-- Felix Creative Hub initial schema

-- ============ Roles ============
create type public.app_role as enum ('admin');

create table public.user_roles (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id) on delete cascade not null,
    role app_role not null,
    unique (user_id, role)
);

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

alter table public.user_roles enable row level security;

create policy "Users can view own roles"
on public.user_roles for select
to authenticated
using (auth.uid() = user_id);

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  )
$$;

-- The first account that ever signs in becomes the site owner (admin).
create or replace function public.grant_admin_to_first_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  end if;
  return new;
end;
$$;

create trigger on_auth_user_created_grant_admin
after insert on auth.users
for each row execute function public.grant_admin_to_first_user();

-- ============ Portfolio ============
create table public.portfolio_items (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    category text not null,
    description text,
    image_url text not null,
    sort_order integer not null default 0,
    created_at timestamptz not null default now()
);

grant select on public.portfolio_items to anon, authenticated;
grant insert, update, delete on public.portfolio_items to authenticated;
grant all on public.portfolio_items to service_role;

alter table public.portfolio_items enable row level security;

create policy "Anyone can view portfolio items"
on public.portfolio_items for select
to anon, authenticated
using (true);

create policy "Admins can insert portfolio items"
on public.portfolio_items for insert
to authenticated
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update portfolio items"
on public.portfolio_items for update
to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete portfolio items"
on public.portfolio_items for delete
to authenticated
using (public.has_role(auth.uid(), 'admin'));

-- ============ Contact messages ============
create table public.contact_messages (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    phone text not null,
    email text,
    message text not null,
    is_read boolean not null default false,
    created_at timestamptz not null default now()
);

grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;
grant all on public.contact_messages to service_role;

alter table public.contact_messages enable row level security;

create policy "Anyone can submit a contact message"
on public.contact_messages for insert
to anon, authenticated
with check (
    char_length(name) between 1 and 100
    and char_length(phone) between 5 and 30
    and char_length(message) between 1 and 2000
    and (email is null or char_length(email) <= 255)
);

create policy "Admins can read contact messages"
on public.contact_messages for select
to authenticated
using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update contact messages"
on public.contact_messages for update
to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete contact messages"
on public.contact_messages for delete
to authenticated
using (public.has_role(auth.uid(), 'admin'));

-- ============ Storage policies for the private "portfolio" bucket ============
-- Public gallery reads images through the storage API; only admins upload.

create policy "Anyone can view portfolio images"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'portfolio');

create policy "Admins can upload portfolio images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can update portfolio images"
on storage.objects for update
to authenticated
using (bucket_id = 'portfolio' and public.has_role(auth.uid(), 'admin'))
with check (bucket_id = 'portfolio' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete portfolio images"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio' and public.has_role(auth.uid(), 'admin'));

-- ============ Sample portfolio items ============
insert into public.portfolio_items (title, category, description, image_url, sort_order) values
('Aurora Monogram Identity', 'Logo Designs', 'Bold geometric monogram crafted for a tech startup — clean lines built to scale from app icon to signage.', '/__l5e/assets-v1/389d0786-d251-4a48-be42-c61c610896ad/work-logo.jpg', 1),
('Dream Bigger Fest Poster', 'Posters & Flyers', 'High-impact event poster series with kinetic type and layered geometry for a creative summit.', '/__l5e/assets-v1/e358a023-50e2-4111-8383-645898cf43e1/work-poster.jpg', 2),
('Vorantix City Campaign', 'Banners', 'Large-format outdoor advertising banner designed to own the skyline at dusk.', '/__l5e/assets-v1/29ce86e6-e542-4633-bdc0-464753f164e3/work-banner.jpg', 3),
('Velara Corporate Identity', 'Business Branding', 'Complete stationery system — cards, letterhead and envelope with a confident royal blue signature.', '/__l5e/assets-v1/c9157930-8874-40ee-bf4e-903b756ca6d5/work-branding.jpg', 4),
('Yourbrand Social System', 'Social Media Designs', 'A cohesive feed of post templates engineered for engagement and instant brand recognition.', '/__l5e/assets-v1/cd44deee-db77-4261-a897-bfb88cb37872/work-social.jpg', 5),
('A Greater Tomorrow — Film Edit', 'Video Editing', 'Cinematic promo cut with color grading, sound design and title work from raw footage to final render.', '/__l5e/assets-v1/f08d357d-6711-4464-b702-c97d810f8667/work-video.jpg', 6);
