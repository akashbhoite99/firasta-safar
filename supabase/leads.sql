-- Leads from the website enquiry forms.
-- Run once in Supabase: SQL Editor → New query → paste → Run.
-- If you already created the table from an earlier version of this file, run only this instead:
--   alter table public.leads add column consent_at timestamptz not null;
--   (add "default now()" before "not null" if the table already has rows)
-- Only the server (service role) can touch this table. The public (anon) and signed-in
-- (authenticated) roles get no table privileges and, with RLS on and no policies, no rows.

create table public.leads (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  status         text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  name           text not null check (char_length(name) between 2 and 200),
  phone          text not null check (char_length(phone) between 7 and 20),
  email          text check (email is null or char_length(email) <= 200),
  interest_type  text not null check (interest_type in ('package', 'destination', 'stay', 'general')),
  interest_slug  text check (interest_slug is null or char_length(interest_slug) <= 100),
  interest_label text not null check (char_length(interest_label) <= 200),
  travel_month   text check (travel_month is null or travel_month ~ '^(\d{4}-\d{2}|flexible)$'),
  checkin        date,
  checkout       date,
  adults         smallint not null check (adults between 1 and 50),
  children       smallint not null default 0 check (children between 0 and 30),
  message        text not null default '' check (char_length(message) <= 2000),
  page_url       text not null check (char_length(page_url) <= 500),
  ip_hash        text,          -- keyed one-way hash (HMAC with RATE_LIMIT_SALT) of the sender's IP, only for rate limiting
  consent_at     timestamptz not null,  -- when the visitor ticked the consent box and sent the form
  email_sent_at  timestamptz,   -- set when the notification email was sent
  email_error    text           -- set if the email failed (the lead is still saved)
);

-- Row Level Security on, with NO policies: anon and authenticated get no rows at all.
alter table public.leads enable row level security;

-- No table privileges for the public or signed-in roles.
revoke all on table public.leads from public, anon, authenticated;

-- Only what the server needs: add leads, read them (rate-limit check, future admin page),
-- and record whether the email was sent. No delete.
grant select, insert, update on table public.leads to service_role;

create index leads_created_at_idx on public.leads (created_at desc);
create index leads_ip_hash_created_at_idx on public.leads (ip_hash, created_at desc);
create index leads_phone_created_at_idx on public.leads (phone, created_at desc);
