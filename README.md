# PROJECT NAME
(more shield badges here for completion of projects for the most part)

PREVIEW: [link]()

## Overview

## Pick Up Where You Left Off

```bash
npm install
npm run dev      # http://localhost:3000
```

* **Status:**
* **Next steps:**
* **Known problems:**
* **Env values live in:** (password manager / Vercel dashboard / ...)

## Utilization
(mostly explaining the package.json as well)

* Framework: Next 16 (App Router) + TypeScript
* Notable libraries used
  * Zod - API input validation
  * React Icons - explain here
  * ...
* Services
  * ? - authentication
  * ? - storage
  * ? - database
  * ...
* Deployment:

## Scripts

| Command | Does |
| ------- | ---- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | Type check |
| `npm run lint` | ESLint |

## API

| Method | Path | Does |
| ------ | ---- | ---- |
| GET | `/api/health` | Health check |
| GET, POST | `/api/items` | List, create |
| GET, PATCH, DELETE | `/api/items/[id]` | Read, update, delete |
| GET, PUT | `/api/user` | Current user (stub) |

**Before deploying, replace two files:**

* `src/lib/server/auth.ts` - gives everyone the same demo user in development and returns 401 in production until you add a real session check.
* `src/lib/server/items.repository.ts` - stores data in memory. It resets on restart and is not shared between serverless instances.

**New resource:** copy `schemas/item.schema.ts`, the repository, `app/api/items/`, and `services/*/items.*.ts`. Wrap handlers in `withUser()` for auth and `{ error }` responses; validate with `readBody()`.

## Data: Services

Pages never call Firebase, Supabase or `fetch` directly. They import from `@/services`, and `src/services/index.ts` picks each source:

| Provider | Use it when | Setup |
| -------- | ----------- | ----- |
| `rest` (items default) | This app's API, or template-node / template-nest | `NEXT_PUBLIC_API_URL` for a separate backend |
| `mock` (auth default) | Building UI | None. Fake auth: never deploy it |
| `firebase` | No private backend | `NEXT_PUBLIC_FIREBASE_*`, publish `firestore.rules` |
| `supabase` | No private backend | `NEXT_PUBLIC_SUPABASE_*`, run `items.sql` |

Firebase and Supabase run in the browser, so their security rules are what protect your data. `lib/` only sets clients up. The Firebase and Supabase providers type-check but have not been run.

## Environment Variables

All options are listed, commented out, in `.env`. `NEXT_PUBLIC_*` values are visible in the browser, so never put a secret behind that prefix.

## Project Structure

```text
src/
├── app/
│   ├── _components/     # components used by this page ONLY
│   ├── api/*/route.ts   # API endpoints
│   ├── auth/            # signin, signup
│   ├── items/           # sample CRUD pages
│   ├── path1/           # sample nested route (rename or delete)
│   ├── layout.tsx, providers.tsx
│   └── index.css        # imports from ../styles
├── services/            # data: index.ts + mock/, rest/, firebase/, supabase/
├── lib/                 # client setup; lib/server/ is server-only
├── schemas/             # *.schema.ts (Zod)
├── components/          # shared: primitives/, templates/
├── contexts/            # *.context.tsx
├── providers/
├── stores/              # Zustand (*.store.ts)
├── atoms/               # Jotai (*.atom.ts)
├── hooks/               # use-*.ts
├── constants/
├── styles/              # root, fonts, default, quick, globals (reference only)
├── types/
└── utils/               # *.util.ts
```

## Conventions

* Files and folders: lowercase kebab-case with a role suffix: `color.util.ts`, `item.schema.ts`, `items.rest.ts`, `use-items.ts`
* Private route folders: `_components`
* Components and types: `PascalCase`; functions and variables: `camelCase`
* Utilities are exported as one object: `ColorUtil.hexToRgb()`
* Each component gets its own folder with a `styles.css`
* CSS: BEM; `h-` prefix for helpers; CSS variable tokens
* Imports grouped under comments: `// packages`, `// libraries`, `// css`, `// components`
* `@/` means `src/`

---

# Template Guide
_Delete this section once the project is set up._

## New Project Setup

1. Edit `package.json` **before** installing.
2. Pick your service providers and remove what you don't need.
3. `npm install`, then `npm run dev`.
4. In `.gitignore`, uncomment `.env*` **before the first commit**, then check that `git check-ignore .env` prints `.env`. If you kept the template's git history, `.env` is already tracked: run `git rm --cached .env`.
5. After the first push to GitHub, add a LICENSE and `git pull`.

## Trimming Checklist

- [ ] Unused `services/` folders
- [ ] `lib/firebase.ts` + `firebase`, `lib/supabase.ts` + `@supabase/supabase-js`, `lib/gemini.ts` + `@google/genai`
- [ ] `stores/` + `zustand`, `atoms/` + `jotai`, `providers/`
- [ ] `date-fns` + `utils/date.util.ts`, `chroma-js` + `utils/color.util.ts`
- [ ] `lodash`, `react-icons`, unused utils
- [ ] `tailwindcss`, `@tailwindcss/postcss` + `postcss.config.mjs` if unused (to use it, uncomment the import in `app/index.css`)
- [ ] Sample `items/` and `path1/`
- [ ] `styles/globals.css`
- [ ] `notes.txt`

## Changelog
See [CHANGELOG.md](CHANGELOG.md).
