-- Least-privilege grants for ScamShield's public tables.
-- RLS remains the row-level boundary. These grants remove unnecessary table-level
-- operations (especially TRUNCATE) from browser-facing roles.
--
-- Legacy scan_history and review_requests tables are optional: the current
-- frontend does not require them, so fresh projects can bootstrap profiles alone.

DO $$
BEGIN
  IF to_regclass('public.profiles') IS NOT NULL THEN
    EXECUTE 'REVOKE ALL PRIVILEGES ON TABLE public.profiles FROM anon, authenticated';
    EXECUTE 'GRANT SELECT, INSERT, UPDATE ON TABLE public.profiles TO authenticated';
  END IF;

  IF to_regclass('public.scan_history') IS NOT NULL THEN
    EXECUTE 'REVOKE ALL PRIVILEGES ON TABLE public.scan_history FROM anon, authenticated';
    EXECUTE 'GRANT SELECT, INSERT, DELETE ON TABLE public.scan_history TO authenticated';
  END IF;

  IF to_regclass('public.review_requests') IS NOT NULL THEN
    EXECUTE 'REVOKE ALL PRIVILEGES ON TABLE public.review_requests FROM anon, authenticated';
    EXECUTE 'GRANT SELECT, INSERT ON TABLE public.review_requests TO authenticated';
    EXECUTE 'GRANT UPDATE (review_status, reviewer_classification, reviewer_reason, reviewer_id, reviewed_at, resolved_at, updated_at) ON TABLE public.review_requests TO authenticated';
  END IF;
END
$$;
