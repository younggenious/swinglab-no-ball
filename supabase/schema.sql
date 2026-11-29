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
create policy "Anyone can submit shared swings"
on public.swing_records for insert to anon, authenticated
with check (true);

drop policy if exists "Anyone can view shared swings" on public.swing_records;
create policy "Anyone can view shared swings"
on public.swing_records for select to anon, authenticated
using (true);

revoke all on public.swing_records from anon, authenticated;
grant insert (player_id, distance_m, posture_score, swing_timing, score, swing_speed_kmh, launch_angle)
on public.swing_records to anon, authenticated;
grant select (distance_m, posture_score, swing_timing, score, created_at)
on public.swing_records to anon, authenticated;
grant usage, select on sequence public.swing_records_id_seq to anon, authenticated;
