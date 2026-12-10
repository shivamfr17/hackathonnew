-- Avoid per-row JWT evaluation and index the reviewer foreign key.
-- The review_requests table is retained from the earlier Phase 2 workflow and
-- may not exist in a fresh project that only uses the current frontend.

DO $$
BEGIN
  IF to_regclass('public.review_requests') IS NOT NULL THEN
    EXECUTE 'CREATE INDEX IF NOT EXISTS review_requests_reviewer_id_idx ON public.review_requests (reviewer_id)';

    EXECUTE 'DROP POLICY IF EXISTS "Only reviewers can update review decisions" ON public.review_requests';
    EXECUTE $policy$
      CREATE POLICY "Only reviewers can update review decisions"
        ON public.review_requests
        FOR UPDATE
        TO authenticated
        USING (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'reviewer')
        WITH CHECK (
          ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'reviewer'
          AND (
            reviewer_classification IS NULL
            OR (
              length(trim(coalesce(reviewer_reason, ''))) >= 12
              AND reviewer_id = (SELECT auth.uid())
              AND reviewed_at IS NOT NULL
            )
          )
        )
    $policy$;

    EXECUTE 'DROP POLICY IF EXISTS "Users read own review requests or reviewers read all" ON public.review_requests';
    EXECUTE $policy$
      CREATE POLICY "Users read own review requests or reviewers read all"
        ON public.review_requests
        FOR SELECT
        TO authenticated
        USING (
          (SELECT auth.uid()) = user_id
          OR ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'reviewer'
        )
    $policy$;
  END IF;
END
$$;
