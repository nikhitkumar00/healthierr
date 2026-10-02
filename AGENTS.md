# AGENTS.md

Guidance for AI agents (and humans) working in this repo.

## Project

Healthierr — a weight/BMI tracking PWA. React 19 + Vite + TypeScript, Tailwind CSS 4 + daisyUI 5,
PocketBase backend, Recharts for graphs, sonner for toasts. Deployed to Netlify.

## Commands

```bash
pnpm install
pnpm dev        # vite dev server, PWA service worker enabled in dev too
pnpm build      # tsc -b && vite build  (typecheck is part of the build)
pnpm preview    # serve dist/ — use this to check production/PWA behaviour
pnpm lint       # eslint
```

There is no test suite. Verification = `pnpm build` + `pnpm lint` + loading the pages in a browser.

## Stack rules

- **Package manager is pnpm.** Lockfile is `pnpm-lock.yaml`. Don't switch to npm/yarn.
- **Tailwind 4 + daisyUI 5.** Configured entirely in `src/index.css` via CSS-first config:
  ```css
  @import "tailwindcss";
  @plugin "daisyui" { themes: all; }
  ```
  There is no `tailwind.config.js` and you should not add one.
- **Path alias** `@/` → `src/` (set in both `vite.config.ts` and `tsconfig.app.json`). Use it.
- **Strict TypeScript 6.** `noUnusedLocals` and `noUnusedParameters` are on, so unused vars fail the build.
- **No `baseUrl`** in any tsconfig — TS 6 deprecates it and TS 7 removed it. `paths` is relative to
  the tsconfig that declares it, so `@/*` → `./src/*` works without `baseUrl`.
- **Pinned `daisyui`** (no caret): it ships 35 themes, so a minor bump silently changes the whole
  colour palette. Bump it deliberately.

## daisyUI 5 rules

The official daisyUI skill lives in `.agents/skills/daisyui/` (gitignored — install it locally,
there is no test suite or CI here to catch a bad class). Read its `SKILL.md` and
`components/*.md` before writing or changing UI markup. Key gotchas:

- Colours are `base-100/200/300`, `base-content`, `primary`, `primary-content`, etc.
  **There is no `*-foreground`** — that is shadcn naming and silently renders nothing.
- Do not combine `dark:` with daisyUI colour names; themes already switch.
- Use daisyUI colours instead of raw Tailwind colours (`text-error`, not `text-red-500`) so
  themes keep working.
- Components only exist in their v5 names. Classes removed in v5 and **not** to be reintroduced:
  `form-control`, `label-text`, `label-text-alt`, `input-bordered`, `select-bordered`,
  `textarea-bordered`, `card-compact`, `menu-normal`, `tabs-boxed`, `btn-group`, `w-xs`, `h-xs`.
  Form layout uses `fieldset` / `fieldset-legend` / `fieldset-label`; inputs and selects are
  bordered by default.
- Opacity modifiers only work on real Tailwind colours. `btn-primary/20` generates nothing;
  write `bg-primary/20`.
- Verify class changes against the built CSS, not from memory:
  ```bash
  pnpm build && grep -o '\.your-class' dist/assets/*.css
  ```

## Theming

- All 35 built-in themes are enabled. Theme is stored in `localStorage.theme` and applied as
  `data-theme` on `<html>` by `WeightsProvider` (`src/context/Context.tsx`).
- Never use `dark:` variants for theme-dependent styling.

## Data & auth

- PocketBase client lives in `src/database/db.ts`. The URL comes from `VITE_POCKETBASE_URL`;
  with no `.env` it falls back to `window.location.origin`, so API calls hit the dev server.
- `vite.config.ts` reads the same var to build the service worker's API cache regex. One source
  of truth — don't hardcode the host there. Unset means no cross-origin API to cache.
- Auth token persists in `localStorage.pocketbase_auth`. `WeightsProvider` redirects to
  `/login` when there is no record.
- Water intake is localStorage-only (`waterIntake`, `waterIntakeDate`), not PocketBase.
- Routes are declared in `src/main.tsx`. Protected pages live under the `Layout` route.

## Known lint suppressions

`react-hooks/set-state-in-effect` is off in `eslint.config.js` — this app fetches on mount and
derives form state from context. `react-hooks/static-components` is NOT suppressed; a violation
there is a real bug (see `Chart.tsx` `CustomTooltip`, hoisted to module scope).

## Verifying UI changes

`playwright-cli` is the browser driver. The app needs a logged-in user to show anything but
Login/Signup, so seed the auth store and mock the API before checking protected pages:

```bash
pnpm dev --port 5173 --host 127.0.0.1 &
playwright-cli open http://127.0.0.1:5173/login
```

```js
// playwright-cli run-code --filename=mock.js
async page => {
  const user = { id: "u1", email: "t@e.com", name: "Test", height: 175, age: 30, gender: "male", target: 68, avatar: "" };
  const weights = Array.from({ length: 14 }, (_, i) => ({
    id: "w" + i, user: "u1",
    weight: +(82 - i * 0.6).toFixed(1),
    date: new Date(Date.now() - i * 86400000).toISOString().replace("T", " ").slice(0, 19) + "Z",
  }));
  await page.route("**/api/collections/users/records/**", r =>
    r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(user) }));
  await page.route("**/api/collections/weight_tracker/records**", r =>
    r.fulfill({ status: 200, contentType: "application/json",
      body: JSON.stringify({ page: 1, perPage: 500, totalItems: weights.length, totalPages: 1, items: weights }) }));
  await page.goto("http://127.0.0.1:5173/login");
  await page.evaluate(u => localStorage.setItem("pocketbase_auth", JSON.stringify({ token: "t", record: u })), user);
  await page.goto("http://127.0.0.1:5173/");
  await page.waitForTimeout(2000);
}
```

Then: `playwright-cli screenshot --filename=x.png`, `playwright-cli console`, `playwright-cli close`.

Note the app scrolls inside `<section class="flex-1 overflow-auto">`, not the document — scroll
that element, not `window`.

## Known issues (do not "fix" without being asked)

- `/forgot-password` is linked from the login form but has no route in `main.tsx` → blank page.
- `Save Changes` on Profile uses the `btn-disabled` class (visual only) and stays clickable.
- Profile page uses `min-h-screen` inside an `h-dvh` flex layout, so the theme picker can sit
  under the fixed dock.
- Theme category cards use `bg-base-200` on a `bg-base-200` page, so the card background is invisible.
