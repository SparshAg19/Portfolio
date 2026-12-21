create table public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  message text not null check (char_length(message) between 1 and 2000 and message ~ '[^[:space:]]'),
  reply_email text check (char_length(reply_email) <= 254 and reply_email ~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$')
);
create index messages_time_idx on public.messages(created_at desc);
alter table public.messages enable row level security;
revoke all on public.messages from public, anon, authenticated;
grant insert (message, reply_email) on public.messages to anon;
create policy submit_message on public.messages for insert to anon
  with check (message is not null);

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create function private.limit_messages() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(827364);
  if exists (select 1 from public.messages where created_at > now() - interval '1 minute' offset 29)
  then
    raise sqlstate 'PT429' using message = 'Please try again in a minute';
  end if;
  return new;
end;
$$;
revoke all on function private.limit_messages() from public, anon, authenticated;
create trigger limit_messages before insert on public.messages
for each row execute function private.limit_messages();
