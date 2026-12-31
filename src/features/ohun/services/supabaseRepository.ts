/**
 * Phase 2 Placeholder — NOT imported into Phase 1 runtime bundle.
 *
 * When activating Supabase Free Tier:
 * 1. Create PostgreSQL tables mirroring `src/features/ohun/types/ohun.ts`:
 *    cases, case_members, assets, distributions, proofs, confirmations, audit_logs (append-only).
 * 2. Enforce Row Level Security (RLS) so:
 *    - Members only access dossiers listed in `case_members`.
 *    - `confirmations` INSERT/UPDATE requires `auth.uid() = recipient_user_id` (RM-02 server-side).
 *    - `audit_logs` is populated exclusively via SECURITY DEFINER Postgres triggers.
 * 3. Store uploaded documents inside a private Supabase Storage bucket and issue short-lived signed URLs.
 * 4. Switch `getOhunRepository()` in `services/index.ts` based on environment config.
 */
export const SUPABASE_REPOSITORY_PHASE = 2 as const;
