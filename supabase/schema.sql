-- Run in the Supabase SQL Editor. The table is accessible only to the
-- server-side Edge Function, which uses Supabase's injected secret key.
create table if not exists public.swing_records (
  id bigint generated always as identity primary key,
  player_id uuid not null,
  distance_m smallint not null check (distance_m between 0 and 200),
  posture_score smallint not null check (posture_score between 0 and 100),
  swing_timing text not null check (swing_timing in ('빠름', '양호')),
  score smallint not null check (score between 0 and 100),
  swing_speed_kmh smallint not null check (swing_speed_kmh between 0 and 200),
  launch_angle smallint not null check (launch_angle between 0 and 60),
  created_at timestamptz not null default now()
);

alter table public.swing_records enable row level security;

drop policy if exists "Anyone can submit shared swings" on public.swing_records;
drop policy if exists "Anyone can view shared swings" on public.swing_records;

revoke all on public.swing_records from public, anon, authenticated;
revoke all on sequence public.swing_records_id_seq from public, anon, authenticated;
grant all on public.swing_records to service_role;
grant usage, select on sequence public.swing_records_id_seq to service_role;

create index if not exists swing_records_score_created_idx
  on public.swing_records (score desc, created_at desc);

