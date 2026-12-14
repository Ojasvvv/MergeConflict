// One trip to Neon for both hits and misses. Only the worker winning the
// recipe lease can reserve an inference. The daily counter is shared by
// workers, including concurrent requests for different pairs.
export const acquire = `
with rate as (
  insert into mc_quota(bucket,used) values($1,1)
  on conflict(bucket) do update set used=mc_quota.used+1
  where mc_quota.used<24 returning used
), valid as (
  select 1 from rate where not exists (
    select 1 from unnest($2::text[]) ingredient
    where not exists (select 1 from mc_elements where name=ingredient)
  )
), lease as (
  insert into mc_recipes(pair,owner,expires)
  select $3,$4::uuid,now()+interval '12 seconds' from valid where $7::boolean
  on conflict(pair) do update set owner=excluded.owner,expires=excluded.expires
  -- Reclaim legacy one-day negative entries, never a live lease or success.
  where mc_recipes.result is null and (mc_recipes.expires<now()
    or mc_recipes.expires>now()+interval '1 minute') returning owner
), budget as (
  insert into mc_quota(bucket,used) select $5,1 from lease
  on conflict(bucket) do update set used=mc_quota.used+1
  where mc_quota.used<$6 returning used
)
select exists(select from rate) as allowed,
       exists(select from valid) as valid,
       exists(select from lease) as acquired,
       exists(select from budget) as reserved,
       r.expires>now()+interval '1 minute' as settled,
       e.name,e.emoji
from (values(1)) d(i)
left join mc_recipes r on r.pair=$3
left join mc_elements e on e.slug=r.result`;

// Coalesce reversed pairs as well. Only keep confirmed results, and keep
// negative entries briefly so they cannot outlive Neon's expiry.
export function makeCache(limit = 2048) {
  const hits = new Map(),
    pending = new Map();
  return async (pair, lookup) => {
    const found = hits.get(pair);
    if (found?.expires > Date.now()) return found.value;
    if (pending.has(pair)) return pending.get(pair);
    const job = lookup();
    pending.set(pair, job);
    try {
      const result = await job;
      if (result.settled) {
        if (hits.size >= limit) hits.delete(hits.keys().next().value);
        hits.set(pair, {
          value: result,
          expires: Date.now() + (result.name ? 3600000 : 30000),
        });
      }
      return result;
    } finally {
      pending.delete(pair);
    }
  };
}

// One atomic write. A losing lease cannot create an orphan element. Return
// the stored representation even when a different pair chose the same slug.
export const commitRecipe = `
with owned as (
  select pair from mc_recipes where pair=$1 and owner=$2::uuid and result is null for update
), card as (
  insert into mc_elements(slug,name,emoji,description)
  select $3,$4,$5,'' from owned
  on conflict(slug) do update set name=mc_elements.name
  returning slug,name,emoji
), saved as (
  update mc_recipes set result=card.slug, expires='infinity'
  from card where pair=$1 and owner=$2::uuid returning card.name,card.emoji
) select name,emoji from saved`;
