DO $$
DECLARE
  target_ids uuid[] := ARRAY['46a896f1-adc1-4fd4-8657-b4fc67c1272f'::uuid, '2a881160-b4cd-4c05-945b-12a889f6de77'::uuid];
  target_org uuid := 'a0000000-0000-0000-0000-000000000001'::uuid;
  removed_count integer;
BEGIN
  PERFORM id FROM public.loans WHERE id = ANY(target_ids) AND organization_id = target_org FOR UPDATE;
  IF (SELECT count(*) FROM public.loans WHERE organization_id = target_org AND ((id = target_ids[1] AND loan_number = 'LN01112' AND status = 'rejected') OR (id = target_ids[2] AND loan_number = 'LN01113' AND status = 'postponed')) AND lower(regexp_replace(btrim(client), '\s+', ' ', 'g')) = 'rachel wanjiku kanyua') <> 2 THEN
    RAISE EXCEPTION 'Loan identity or status has changed; no loans deleted';
  END IF;
  IF EXISTS (SELECT 1 FROM public.loan_transactions WHERE loan_id = ANY(target_ids))
     OR EXISTS (SELECT 1 FROM public.client_account_transactions WHERE related_loan_id = ANY(target_ids))
     OR EXISTS (SELECT 1 FROM public.mpesa_transactions WHERE matched_loan_id = ANY(target_ids))
     OR EXISTS (SELECT 1 FROM public.loan_documents WHERE loan_id = ANY(target_ids))
     OR EXISTS (SELECT 1 FROM public.loan_schedule WHERE loan_id = ANY(target_ids) AND (coalesce(amount_paid, 0) <> 0 OR organization_id <> target_org)) THEN
    RAISE EXCEPTION 'Linked payments or other records found; no loans deleted';
  END IF;
  DELETE FROM public.loan_schedule WHERE loan_id = ANY(target_ids) AND organization_id = target_org;
  DELETE FROM public.loans WHERE id = ANY(target_ids) AND organization_id = target_org;
  GET DIAGNOSTICS removed_count = ROW_COUNT;
  IF removed_count <> 2 THEN
    RAISE EXCEPTION 'Expected exactly two loans to be deleted';
  END IF;
END $$;