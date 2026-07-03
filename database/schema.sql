-- Supabase SQL editor에서 아래 스크립트를 실행해 결과 저장용 테이블을 생성하세요.

create table if not exists public.mbti_results (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  mbti_type text not null,
  answers jsonb not null
);

-- Row Level Security 활성화
alter table public.mbti_results enable row level security;

-- 익명(anon) 사용자가 결과를 저장(insert)할 수 있도록 허용
create policy "Allow anonymous insert"
  on public.mbti_results
  for insert
  to anon
  with check (true);

-- 익명(anon) 사용자가 누적 참여자 수를 집계(select)할 수 있도록 허용
create policy "Allow anonymous select"
  on public.mbti_results
  for select
  to anon
  using (true);
