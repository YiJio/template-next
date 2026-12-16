create table items (
	id uuid primary key default gen_random_uuid(),
	owner_id uuid not null default auth.uid() references auth.users on delete cascade,
	title text not null,
	description text not null default '',
	created_at timestamptz not null default now()
);

alter table items enable row level security;

create policy "owners only" on items for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
