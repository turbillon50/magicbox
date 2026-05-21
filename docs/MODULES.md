# Adding a module

1. Create `modules/<id>/` with a `README.md` describing the module.
2. Add the module to `config/modules.config.ts` with id, category, name,
   description, routes, nav items and required permissions.
3. If the module needs new permissions, add them to
   `config/permissions.config.ts`.
4. Add Drizzle schemas under `lib/db/schema/<module>.ts`.
5. If the module surfaces routes, create them under
   `app/(dashboard)/dashboard/<module>/` or `app/(admin)/admin/<module>/`.
6. Wire shared services into `services/<module>.service.ts`.
