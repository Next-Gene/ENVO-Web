# envo

Angular 21 + PrimeNG 21 + Tailwind CSS 4.

An empty, ready-to-fill structure: 5 projects (`landing`, `dashboard`, `github`, `slack`, `jira`) already linked
together in `src/app/app.routes.ts` (lazy loaded, one domain, no reload, all preloaded in the background).

```bash
npm install     # if npm fails with "edgesOut": npm install --legacy-peer-deps
npm start
```

```
src/
├── design-system/        tokens/  theme/  ui/
└── app/
    ├── app.routes.ts     links the 5 projects
    ├── layout/
    ├── core/             services  interceptors  guards  interfaces  tokens
    ├── shared/           components  directives  pipes  models  utils
    └── projects/
        └── <project>/
            ├── <project>.routes.ts
            ├── core/     services  interfaces  interceptors  adapters  enums  constants  guards  state
            ├── features/
            └── shared/   components  pipes  directives
```

Path aliases (tsconfig): `@design-system/*` `@core` `@shared` `@landing` `@dashboard` `@github` `@slack` `@jira`.
