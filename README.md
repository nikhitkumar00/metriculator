# Metriculator

My first weight tracker, built in February 2025 with Next.js and PocketBase. You could sign up, log your weight, and see your entries in a table.

A few days later I rebuilt the same idea as Healthierr. The first version is in the [healthierr](https://github.com/nikhitkumar00/healthierr) repo, and the one I still work on is [healthierr-v2](https://github.com/nikhitkumar00/healthierr-v2). This repo is just kept as the starting point.

## Running it

It needs a PocketBase backend. Back then I had my instance URL and a user ID written directly in `db/db.ts` — those are read from environment variables now. Copy `.env.example` to `.env.local` and fill in your own values:

```bash
pnpm install
pnpm dev
```

The dependencies are from early 2025 and haven't been touched since, so I'd update them (`pnpm update`) before running this anywhere serious.
