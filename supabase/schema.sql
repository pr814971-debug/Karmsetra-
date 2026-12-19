-- KarmSetra marketplace schema. Run in Supabase SQL editor.
create extension if not exists pgcrypto;
create table if not exists public.profiles(
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null, role text not null check(role in('customer','professional','company','admin')),
 headline text, bio text, phone text, city text, state text, avatar_url text,
 verification_status text not null default 'unverified' check(verification_status in('unverified','pending','verified','rejected')),
 created_at timestamptz default now()
);
create table if not exists public.skills(id uuid primary key default gen_random_uuid(),name text unique not null,category text not null);
create table if not exists public.profile_skills(profile_id uuid references public.profiles(id) on delete cascade,skill_id uuid references public.skills(id),experience_years numeric default 0,primary key(profile_id,skill_id));
create table if not exists public.portfolio_items(id uuid primary key default gen_random_uuid(),profile_id uuid references public.profiles(id) on delete cascade,title text not null,description text,media_url text not null,media_type text not null check(media_type in('image','video','link')),created_at timestamptz default now());
create table if not exists public.services(id uuid primary key default gen_random_uuid(),professional_id uuid references public.profiles(id) on delete cascade,title text not null,category text not null,description text,starting_price numeric(12,2),price_unit text default 'visit',city text,is_active boolean default true,created_at timestamptz default now());
create table if not exists public.bookings(id uuid primary key default gen_random_uuid(),customer_id uuid references public.profiles(id),professional_id uuid references public.profiles(id),service_id uuid references public.services(id),scheduled_at timestamptz,address text not null,customer_note text,status text not null default 'requested' check(status in('requested','accepted','rejected','in_progress','completed','cancelled','disputed')),quoted_amount numeric(12,2),final_amount numeric(12,2),created_at timestamptz default now());
create table if not exists public.reviews(id uuid primary key default gen_random_uuid(),booking_id uuid unique references public.bookings(id),reviewer_id uuid references public.profiles(id),reviewee_id uuid references public.profiles(id),rating int check(rating between 1 and 5),comment text,created_at timestamptz default now());
create table if not exists public.companies(id uuid primary key default gen_random_uuid(),owner_id uuid references public.profiles(id),name text not null,website text,description text,city text,verification_status text default 'pending');
create table if not exists public.jobs(id uuid primary key default gen_random_uuid(),company_id uuid references public.companies(id),title text not null,description text not null,location text,work_mode text check(work_mode in('onsite','hybrid','remote')),employment_type text,salary_min numeric,salary_max numeric,status text default 'open',created_at timestamptz default now());
create table if not exists public.job_applications(id uuid primary key default gen_random_uuid(),job_id uuid references public.jobs(id),applicant_id uuid references public.profiles(id),cover_note text,status text default 'submitted',created_at timestamptz default now(),unique(job_id,applicant_id));
create table if not exists public.commission_rules(id uuid primary key default gen_random_uuid(),category text,commission_type text not null check(commission_type in('fixed','percentage')),commission_value numeric not null,active boolean default true);
create table if not exists public.commission_ledger(id uuid primary key default gen_random_uuid(),booking_id uuid unique references public.bookings(id),gross_amount numeric not null,commission_amount numeric not null,professional_payout numeric not null,status text default 'pending',created_at timestamptz default now());
create table if not exists public.reports(id uuid primary key default gen_random_uuid(),reporter_id uuid references public.profiles(id),reported_profile_id uuid references public.profiles(id),booking_id uuid references public.bookings(id),reason text not null,status text default 'open',created_at timestamptz default now());

-- Enable RLS; policies below are a conservative starting point. Test every role before launch.
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.profile_skills enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.services enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.companies enable row level security;
alter table public.jobs enable row level security;
alter table public.job_applications enable row level security;
alter table public.commission_rules enable row level security;
alter table public.commission_ledger enable row level security;
alter table public.reports enable row level security;
create policy "Public profile view" on public.profiles for select using (true);
create policy "Own profile insert" on public.profiles for insert with check(auth.uid()=id);
create policy "Own profile update" on public.profiles for update using(auth.uid()=id) with check(auth.uid()=id);
create policy "Skills public read" on public.skills for select using(true);
create policy "Profile skills public read" on public.profile_skills for select using(true);
create policy "Own profile skills" on public.profile_skills for all using(auth.uid()=profile_id) with check(auth.uid()=profile_id);
create policy "Portfolio public read" on public.portfolio_items for select using(true);
create policy "Own portfolio manage" on public.portfolio_items for all using(auth.uid()=profile_id) with check(auth.uid()=profile_id);
create policy "Active services public read" on public.services for select using(is_active=true or auth.uid()=professional_id);
create policy "Own services manage" on public.services for all using(auth.uid()=professional_id) with check(auth.uid()=professional_id);
create policy "Booking participants read" on public.bookings for select using(auth.uid()=customer_id or auth.uid()=professional_id);
create policy "Customer creates booking" on public.bookings for insert with check(auth.uid()=customer_id);
create policy "Participants update booking" on public.bookings for update using(auth.uid()=customer_id or auth.uid()=professional_id);
create policy "Reviews public read" on public.reviews for select using(true);
create policy "Customer can review own completed booking" on public.reviews for insert with check(auth.uid()=reviewer_id and exists(select 1 from public.bookings b where b.id=booking_id and b.customer_id=auth.uid() and b.professional_id=reviewee_id and b.status='completed'));
create policy "Company public read" on public.companies for select using(true);
create policy "Company owner manage" on public.companies for all using(auth.uid()=owner_id) with check(auth.uid()=owner_id);
create policy "Open jobs public read" on public.jobs for select using(status='open');
create policy "Applications own read" on public.job_applications for select using(auth.uid()=applicant_id);
create policy "Applicants create own" on public.job_applications for insert with check(auth.uid()=applicant_id);
-- Commission rules, ledger, reports are server/admin-only: do not expose client write policies.
