-- 知己體質 Phase 2：管理員讀取政策（profiles / results）＋匯出日誌表
-- 執行位置：Supabase Dashboard → SQL Editor → 貼上成段 → Run（可重複執行）
-- 前置：已執行登錄系統 schema 與 daily_checkins schema（profiles.is_admin 欄位已加）。
-- daily_checkins 已有 admin read policy，唔使再加。
-- 點解要用函數：profiles 的 policy 若直接 subquery 返 profiles 會觸發 RLS 無限遞迴；
-- security definer 函數繞過 RLS 讀旗標，係 Supabase 建議做法。

create or replace function public.current_user_is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$ select coalesce((select is_admin from public.profiles where id = auth.uid()), false) $$;

grant execute on function public.current_user_is_admin() to anon, authenticated;

drop policy if exists "Admins read all profiles" on public.profiles;
create policy "Admins read all profiles" on public.profiles
  for select using (public.current_user_is_admin());

drop policy if exists "Admins read all results" on public.results;
create policy "Admins read all results" on public.results
  for select using (public.current_user_is_admin());

-- 匯出日誌（可選）：管理員每次匯出寫一筆；未建此表時網站會自動略過記錄，唔影響匯出。
create table if not exists public.admin_export_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references auth.users(id) on delete cascade,
  admin_email text,
  target text,
  row_count int,
  created_at timestamptz not null default now()
);
alter table public.admin_export_logs enable row level security;
grant select, insert on public.admin_export_logs to authenticated;
drop policy if exists "Admins insert own export logs" on public.admin_export_logs;
create policy "Admins insert own export logs" on public.admin_export_logs
  for insert with check (auth.uid() = admin_id and public.current_user_is_admin());
drop policy if exists "Admins read export logs" on public.admin_export_logs;
create policy "Admins read export logs" on public.admin_export_logs
  for select using (public.current_user_is_admin());

-- 將自己設為管理員（改成您的管理員登入電郵後，單獨執行呢一句）：
-- update public.profiles set is_admin = true where email = 'your-admin-email@example.com';
