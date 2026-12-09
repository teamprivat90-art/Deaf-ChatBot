create table public.chats(id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, title text not null, messages jsonb not null default '[]', updated_at timestamptz not null default now());
alter table public.chats enable row level security;
create policy own_chats on public.chats for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create table public.usage_daily(user_id uuid references auth.users on delete cascade, day date, count integer not null default 0, primary key(user_id,day));
alter table public.usage_daily enable row level security;
create function public.consume_chat_quota() returns boolean language plpgsql security definer set search_path = '' as $$
declare n integer; begin
if auth.uid() is null then return false; end if;
insert into public.usage_daily(user_id,day,count) values(auth.uid(),current_date,1) on conflict(user_id,day) do update set count=public.usage_daily.count+1 where public.usage_daily.count<30 returning count into n;
return n is not null; end; $$;
revoke all on function public.consume_chat_quota() from public;
grant execute on function public.consume_chat_quota() to authenticated;
