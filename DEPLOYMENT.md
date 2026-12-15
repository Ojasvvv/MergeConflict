# Deploy Merge Conflict

Use Vercel for the Next.js app, Neon for PostgreSQL and Cerebras for new online recipes. The downloadable HTML works by itself. The full game needs a host that runs both API routes.

## Import the repository

1. Open [Vercel New Project](https://vercel.com/new) and import `Ojasvvv/MergeConflict` from GitHub. For a fork, choose your own repository.
2. Use **Next.js**, the root directory `./` and the default install and output settings. Let Vercel run `npm run build`. That command regenerates the recipe index and invokes Next.js with webpack.
3. Use [Node.js 24.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) and confirm that `main` is the production branch.
4. Add the production environment variables below before clicking **Deploy**. Keep preview deployments on an isolated database or leave their credentials empty.

## Environment variables

On an existing installation, copy individual values from the private `.env.local` file into the [Vercel environment settings](https://vercel.com/docs/environment-variables/managing-environment-variables). Keep the names exactly as written. Never paste credentials into the repository, share artwork or a public environment variable.

| Variable | Production value |
| --- | --- |
| `DATABASE_URL` | Connection string from the intended Neon database |
| `CEREBRAS_API_KEY` | Primary Cerebras key |
| `CEREBRAS_API_KEY_2` through `CEREBRAS_API_KEY_5` | Optional backup keys, one per variable. Omit empty slots. |
| `DAILY_LIMIT` | `500` for a shared budget of 500 provider attempts per UTC day. Retries also consume attempts. |
| `SITE_URL` | `https://mergeconflict.ojasv.tech` for the official site. Use your own public HTTPS address for a fork. |

A database alone enables world firsts. The database and at least one key enable shared recipes and new suggestions. The browser can play built-in recipes and challenges with neither.

### First run on a new database

Skip this section if the target Neon database already has the five game tables and 180 built-in milestones. Online trophies use the existing tables. The first verified claim registers each additional title automatically. Database setup is separate from the web build.

For a fresh checkout, install dependencies and create a private environment file. The copy command preserves an existing file.

```bash
npm ci
cp -n .env.example .env.local
```

Fill in the new connection string in `.env.local`, check that it points to the intended database, then run `npm run db:setup` once. This applies [schema.sql](schema.sql) and seeds the milestone catalog. Existing games need no reset when deploying a code change.

## Attach the domain

1. On Vercel, first open the generated `.vercel.app` URL and verify that the board loads.
2. Go to **Project → Settings → Domains** and add `mergeconflict.ojasv.tech` to production.
3. If Vercel asks for a DNS record, open DNS settings for `ojasv.tech`. For a CNAME use **mergeconflict** as the host and paste the exact target Vercel shows for this project. Leave the root domain and unrelated records alone. If the subdomain already points to Vercel, check its project assignment first.
4. Wait for domain verification and HTTPS. Follow [Vercel’s domain instructions](https://vercel.com/docs/domains/working-with-domains/add-a-domain) for any ownership check.

## Verify without claiming a trophy

Check the generated URL first and the public domain second. These checks do not spend generation quota or create a discovery.

| Address | Expected result |
| --- | --- |
| [Game](https://mergeconflict.ojasv.tech/) | Four starter cards. Logic + Time creates Algorithm. |
| [Public configuration](https://mergeconflict.ojasv.tech/api/first) | `{"site":"https://mergeconflict.ojasv.tech/","enabled":true,"cerebras":true}` with all services configured |
| [Claimed titles](https://mergeconflict.ojasv.tech/api/first?claimed) | A JSON object with a `claimed` list. An empty list is valid. |
| [Recipe snapshot](https://mergeconflict.ojasv.tech/api/craft) | A JSON array of up to 512 completed recipes. An empty array is valid. |

The flags confirm configuration. They cannot prove that a provider key has remaining quota. To check generation, try an unfamiliar pair on a preview with a separate database. A successful attempt stores a shared recipe. Reversing that pair should give the same result.

## Operating the site

- **The generated URL works but the custom address returns 404.** Verify that the hostname belongs to this project and the latest production deployment. Compare the DNS target with the value shown by Vercel.
- **Configuration shows false.** Check the Production scope and spelling, then redeploy. Changes to environment variables apply to new deployments.
- **Shares point to the wrong place.** Update `SITE_URL` and redeploy. To change the download too, set the same value locally and run `npm run offline` before committing the new HTML.
- **Unfamiliar pairs are slow.** Inspect the craft response’s `Server-Timing` header. Compare `lookup`, `generation` and `commit`. Choose a function region near the Neon database if database trips dominate.
- **Updating production.** With [Vercel’s GitHub integration](https://vercel.com/docs/git/vercel-for-github), pushes to the production branch trigger deployments. Rolling back application code leaves database rows and browser saves in place.
