-- tweetsテーブルを作成
create table if not exists public.tweets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  user_email text not null,
  content text not null check (char_length(content) <= 280),
  created_at timestamp with time zone default timezone('utc', now()) not null
);

-- Row Level Security を有効化
alter table public.tweets enable row level security;

-- 全員が読める
create policy "tweets are viewable by everyone"
  on public.tweets for select
  using (true);

-- ログイン済みユーザーは自分のツイートを投稿できる
create policy "users can insert their own tweets"
  on public.tweets for insert
  with check (auth.uid() = user_id);

-- 自分のツイートは削除できる
create policy "users can delete their own tweets"
  on public.tweets for delete
  using (auth.uid() = user_id);

-- リアルタイム更新を有効化
alter publication supabase_realtime add table public.tweets;
