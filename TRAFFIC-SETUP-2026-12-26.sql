-- SaleEarn product traffic setup and low-load batching.
-- Safe to reapply to the current schema: aggregate totals are preserved.
-- Requires public.products(id text, seller_id uuid, status text).
begin;

create table if not exists public.se_traffic_totals_v1 (
  product_id text primary key,
  views bigint not null default 0 check (views >= 0),
  clicks bigint not null default 0 check (clicks >= 0)
);
create table if not exists public.se_traffic_batches_v1 (
  batch_id uuid primary key,
  created_at timestamptz not null default now()
);
create index if not exists se_traffic_batches_v1_created_at_idx
  on public.se_traffic_batches_v1(created_at);
create table if not exists public.se_traffic_rate_v1 (
  ip inet not null,
  bucket timestamptz not null,
  requests integer not null default 1 check (requests > 0),
  primary key (ip,bucket)
);
create index if not exists se_traffic_rate_v1_bucket_idx
  on public.se_traffic_rate_v1(bucket);

alter table public.se_traffic_totals_v1 enable row level security;
alter table public.se_traffic_batches_v1 enable row level security;
alter table public.se_traffic_rate_v1 enable row level security;
revoke all on public.se_traffic_totals_v1, public.se_traffic_batches_v1, public.se_traffic_rate_v1
  from public, anon, authenticated;

create or replace function public.se_traffic_record_batch_v1(p_batch_id uuid, p_events jsonb)
returns jsonb language plpgsql security definer set search_path = pg_catalog, pg_temp as $$
declare n integer; req_ip inet; req_headers jsonb;
begin
  if p_batch_id is null or jsonb_typeof(p_events) is distinct from 'array' then
    raise exception 'Invalid traffic batch' using errcode='22023';
  end if;
  if jsonb_array_length(p_events) not between 1 and 100 then
    raise exception 'Invalid traffic batch size' using errcode='22023';
  end if;
  if exists (
    select 1 from jsonb_array_elements(p_events) e
    where jsonb_typeof(e)<>'object'
       or coalesce(e->>'type','') not in ('view','click')
       or length(coalesce(e->>'id','')) not between 1 and 200
  ) then
    raise exception 'Invalid traffic event' using errcode='22023';
  end if;
  if exists(select 1 from public.se_traffic_batches_v1 where batch_id=p_batch_id) then
    return jsonb_build_object('saved',true,'duplicate',true);
  end if;
  begin
    req_headers:=nullif(current_setting('request.headers',true),'')::jsonb;
    req_ip:=nullif(btrim(split_part(req_headers->>'x-forwarded-for',',',1)),'')::inet;
  exception when others then
    raise exception 'Traffic request address unavailable' using errcode='42501';
  end;
  if req_ip is null then
    raise exception 'Traffic request address unavailable' using errcode='42501';
  end if;
  insert into public.se_traffic_rate_v1(ip,bucket,requests)
  values(req_ip,date_bin(interval '5 minutes',now(),'2000-01-01 00:00:00+00'::timestamptz),1)
  on conflict (ip,bucket) do update
    set requests=public.se_traffic_rate_v1.requests+1
    where public.se_traffic_rate_v1.requests<100
  returning requests into n;
  if n is null then
    raise exception 'Traffic rate limit exceeded; retry later' using errcode='P0001';
  end if;
  insert into public.se_traffic_batches_v1(batch_id) values(p_batch_id) on conflict do nothing;
  get diagnostics n=row_count;
  if n=0 then return jsonb_build_object('saved',true,'duplicate',true); end if;
  insert into public.se_traffic_totals_v1(product_id,views,clicks)
  select p.id,
         count(*) filter(where e->>'type'='view'),
         count(*) filter(where e->>'type'='click')
  from jsonb_array_elements(p_events) e
  join public.products p on p.id=e->>'id' and p.status='active'
  group by p.id
  order by p.id
  on conflict(product_id) do update
    set views=public.se_traffic_totals_v1.views+excluded.views,
        clicks=public.se_traffic_totals_v1.clicks+excluded.clicks;
  return jsonb_build_object('saved',true);
end $$;

create or replace function public.se_traffic_seller_totals_v1()
returns jsonb language plpgsql security definer set search_path = pg_catalog, pg_temp as $$
declare answer jsonb;
begin
  if auth.uid() is null then
    raise exception 'Sign in required' using errcode='42501';
  end if;
  select jsonb_build_object('views',coalesce(sum(t.views),0),'clicks',coalesce(sum(t.clicks),0))
    into answer
  from public.products p
  left join public.se_traffic_totals_v1 t on t.product_id=p.id
  where p.seller_id=auth.uid();
  return answer;
end $$;

revoke all on function public.se_traffic_record_batch_v1(uuid,jsonb) from public;
revoke all on function public.se_traffic_seller_totals_v1() from public, anon;
grant execute on function public.se_traffic_record_batch_v1(uuid,jsonb) to anon, authenticated;
grant execute on function public.se_traffic_seller_totals_v1() to authenticated;

-- The connected project already has an hourly cleanup job. Do not alter retention here.

notify pgrst, 'reload schema';
commit;
