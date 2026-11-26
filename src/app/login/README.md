# /login

**Purpose:** Sign in with Supabase email & password.

**Access:** Public. Signed-in users are redirected to `/dashboard`.

**Data:** `db.signIn(email, password)` → `profiles` + `org_settings` loaded by `AuthProvider` (`src/lib/auth.tsx`). Inactive profiles are signed out.

**Customize:** Left panel copy and tagline come from Settings → General.

**Migration notes:** Auth is behind the adapter. To add Google / Microsoft SSO, call `supabase().auth.signInWithOAuth()` from a new button and keep the `handle_new_user` trigger.
