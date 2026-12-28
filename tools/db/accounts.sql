-- The database of SkillBridge accounts (Supabase). Run once in a new project, as one migration.
-- One row for each saved record of a learner (the same keys and texts the browser keeps).
create table public.progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  key text not null check (key ~ '^skillbridge\.[A-Za-z0-9_.-]{1,120}$'),
  value text check (octet_length(value) <= 1000000),          -- null: the learner removed this record
  version integer not null default 1 check (version > 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update on public.progress to authenticated;
create policy "read own progress" on public.progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own progress" on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "change own progress" on public.progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- One learner can keep at most 400 records and 8 MB in all.
create function public.check_progress_size() returns trigger language plpgsql security invoker set search_path = '' as $$
declare n integer; total bigint;
begin
  select count(*), coalesce(sum(octet_length(value)), 0) into n, total from public.progress where user_id = new.user_id and key <> new.key;
  if n >= 400 or total + coalesce(octet_length(new.value), 0) > 8000000 then raise exception 'progress_full' using errcode = 'P0001'; end if;
  return new;
end $$;
revoke all on function public.check_progress_size() from public, anon, authenticated;
create trigger progress_size before insert or update on public.progress for each row execute function public.check_progress_size();

-- One round trip. have: {key: version} known to the browser. changes: [{key, value, version}], version 0 for a new record.
-- A change is saved only when it was made on top of the newest version. Everything newer than "have" comes back in rows.
create function public.sync_progress(have jsonb, changes jsonb) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare me uuid := auth.uid(); c jsonb; v integer; saved jsonb := '{}'::jsonb; newer jsonb;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '28000'; end if;
  if jsonb_typeof(have) <> 'object' or jsonb_typeof(changes) <> 'array' or jsonb_array_length(changes) > 400 then raise exception 'bad_request' using errcode = '22023'; end if;
  for c in select * from jsonb_array_elements(changes) loop
    v := null;
    if (c ->> 'version')::integer = 0 then
      insert into public.progress as p (user_id, key, value) values (me, c ->> 'key', c ->> 'value') on conflict (user_id, key) do nothing returning p.version into v;
    else
      update public.progress as p set value = c ->> 'value', version = p.version + 1, updated_at = now()
        where p.user_id = me and p.key = c ->> 'key' and p.version = (c ->> 'version')::integer returning p.version into v;
    end if;
    if v is not null then saved := saved || jsonb_build_object(c ->> 'key', v); end if;
  end loop;
  select coalesce(jsonb_agg(jsonb_build_object('key', p.key, 'value', p.value, 'version', p.version)), '[]'::jsonb) into newer
    from public.progress p where p.user_id = me and not (saved ? p.key) and p.version is distinct from (have ->> p.key)::integer;
  return jsonb_build_object('saved', saved, 'rows', newer);
end $$;
revoke all on function public.sync_progress(jsonb, jsonb) from public, anon;
grant execute on function public.sync_progress(jsonb, jsonb) to authenticated;

-- A learner can delete the own account. Progress goes with it (on delete cascade).
create function public.delete_my_account() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in' using errcode = '28000'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
