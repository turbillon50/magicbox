# Services

Server-only business logic. Pages render; services handle logic; modules own
features; configs control behaviour. Services read from `lib/db/client` and
return safely typed values, falling back to demo data when the DB is not
configured.
