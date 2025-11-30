-- Create waitlist table
create table public.waitlist (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.waitlist enable row level security;

-- Allow public inserts (anyone can join waitlist)
create policy "Anyone can insert into waitlist" on public.waitlist
  for insert with check (true);

-- Only admins/service role can view
create policy "Service role can view waitlist" on public.waitlist
  for select using (auth.role() = 'service_role');
