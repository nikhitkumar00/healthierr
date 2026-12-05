# Healthierr (v1)

The first version of Healthierr, a weight and BMI tracker that runs as a PWA. Log your weight, see your BMI and progress charts, and keep track of your water intake for the day.

I later rebuilt this as Healthierr v2, which is in the [healthierr-v2](https://github.com/nikhitkumar00/healthierr-v2) repo — that one has friends, offline sync and tests. This repo is kept as the earlier version.

## Running it

It needs a PocketBase backend. Copy `.env.example` to `.env` and put your instance URL in `VITE_POCKETBASE_URL`, then:

```bash
pnpm install
pnpm dev
```

`pnpm build` creates the production build.

Built with React, TypeScript, Vite, Tailwind CSS and PocketBase.
