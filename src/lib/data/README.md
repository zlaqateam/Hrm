# Data layer (the migration boundary)

| File | Role |
|---|---|
| `adapter.ts` | `DataAdapter` interface. The contract the backend implements. |
| `index.ts` | Exports `db` (`supabaseAdapter`). **Pages import only this.** |
| `supabase.ts` | Supabase backend. Security is in SQL RLS. |
| `defaults.ts` | Default `OrgSettings` and settings normalizer (zero user data). |

## Usage
```ts
import { db } from '@/lib/data';
const rows = await db.list('attendance', { filter: { user_id }, gte: ['date', '2026-11-01'], order: ['date', 'desc'], limit: 30 });
await db.update('key_results', id, { current_value: 42 });
const unsubscribe = db.subscribe('messages', reload);
```
Or in components: `const { rows, reload } = useTable('tasks', { order: ['created_at', 'desc'] })`.

## Adding a table
1. SQL in a new migration + RLS policies.
2. Type in `src/lib/types.ts` and add to `Tables` + `TABLES`.
No adapter change needed: CRUD is generic.
