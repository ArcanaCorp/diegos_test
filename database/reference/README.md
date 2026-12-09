# Database reference snapshots

This directory contains exported schema metadata from the Supabase project used by Diego's ERP.

These files are **reference snapshots**, not ordered migrations and not safe to execute as a single SQL script.

- `db.sql`: table definitions and relationships exported for inspection.
- `rpc.json`: exported PostgreSQL function definitions and metadata.
- `policy-rls.json` and `rls-tables.json`: RLS policies and table RLS status.
- `indexes.json`, `constraints.json`, `trigger*.json`, `type-enum.json`, `extensions.json`, `privilegios.json`, `permisos.json`, `secuence.json`, `visits-view.json`: supporting database metadata.

Version future executable database changes separately under `database/migrations/`. Before applying any migration, compare the intended change with the live Supabase schema.
