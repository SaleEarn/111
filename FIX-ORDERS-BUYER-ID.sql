-- Fix: se_checkout.protect_order() must not overwrite a valid buyer_id with NULL.
-- Safe to re-run. This changes only the trigger function; it does not update rows,
-- relax NOT NULL, disable triggers/RLS, or alter existing orders.
BEGIN;

CREATE OR REPLACE FUNCTION se_checkout.protect_order()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  a se_checkout.attempts%ROWTYPE;
  v_uid uuid := auth.uid();
  v_role text := coalesce(auth.role(), '');
BEGIN
  SELECT * INTO a
  FROM se_checkout.attempts
  WHERE reference_id = NEW.id::text;

  IF NOT FOUND THEN
    RETURN NEW;
  END IF;

  -- The checkout attempt is authoritative for payment state and sale details.
  IF TG_OP = 'UPDATE' AND lower(OLD.status::text) IN ('success','paid','completed','refunded') THEN
    NEW.status := OLD.status;
  ELSIF a.gateway_state = 'CANCELLED' THEN
    NEW.status := 'cancelled';
  ELSIF a.gateway_state = 'PAID' THEN
    NEW.status := 'success';
  ELSE
    NEW.status := 'pending';
  END IF;

  -- Prefer the server-verified buyer on the attempt. Older/guest attempts can
  -- have buyer_auth NULL; in that case, keep a supplied buyer only when it is
  -- the authenticated caller, an Admin-provided mapping, or from service_role.
  IF a.buyer_auth IS NOT NULL THEN
    NEW.buyer_id := a.buyer_auth;
  ELSE
    IF TG_OP = 'UPDATE' AND NEW.buyer_id IS NULL THEN
      NEW.buyer_id := OLD.buyer_id;
    END IF;

    IF NEW.buyer_id IS NULL THEN
      RAISE EXCEPTION 'Buyer identity missing for checkout order %', NEW.id
        USING ERRCODE = '23502';
    END IF;

    IF v_role <> 'service_role'
       AND NEW.buyer_id IS DISTINCT FROM v_uid
       AND NOT EXISTS (
         SELECT 1
         FROM public.admin_users au
         WHERE au.user_id = v_uid
       ) THEN
      RAISE EXCEPTION 'Buyer identity must match the signed-in buyer or a verified Admin';
    END IF;
  END IF;

  NEW.seller_id := a.seller_auth;
  NEW.product_id := a.product_id;
  NEW.amount := a.amount;
  NEW.saleearn_meta := coalesce(NEW.saleearn_meta, '{}'::jsonb)
    || a.snapshot
    || jsonb_build_object(
      'status', upper(NEW.status::text),
      'paymentVerified', lower(NEW.status::text) = 'success'
    );

  RETURN NEW;
END;
$function$;

COMMIT;

-- Optional read-only verification after running the migration:
-- SELECT pg_get_functiondef('se_checkout.protect_order()'::regprocedure);
