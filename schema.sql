CREATE TABLE IF NOT EXISTS mc_elements (
 slug text PRIMARY KEY, name text NOT NULL, emoji text NOT NULL, description text NOT NULL
);
CREATE TABLE IF NOT EXISTS mc_recipes (
 pair text PRIMARY KEY, result text REFERENCES mc_elements(slug), owner uuid NOT NULL, expires timestamptz NOT NULL DEFAULT 'infinity'
);
CREATE TABLE IF NOT EXISTS mc_quota (
 bucket text PRIMARY KEY, used int NOT NULL, created timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS mc_milestones (
 element text PRIMARY KEY,
 category text NOT NULL
);

-- The primary key decides a race across app instances. No account or IP required.
CREATE TABLE IF NOT EXISTS mc_world_firsts (
 element text PRIMARY KEY REFERENCES mc_milestones(element),
 claim_hash text NOT NULL,
 winning_pair text NOT NULL,
 earned_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
