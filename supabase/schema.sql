-- Studio JPM — Supabase schema
-- Ejecutar en el SQL editor del proyecto Supabase.

create extension if not exists "pgcrypto";

-- Enums
create type service_category as enum ('branding', 'industrial', 'digital', 'estrategia');
create type request_status as enum ('nueva', 'en_revision', 'aprobada', 'en_produccion', 'completada', 'archivada');

-- Perfiles (vinculado a auth.users)
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text default 'cliente',
  created_at timestamptz default now()
);

-- Servicios
create table if not exists services (
  slug text primary key,
  title text not null,
  tagline text,
  description text,
  deliverables text[],
  category service_category,
  image text,
  "order" int default 0
);

-- Casos de estudio
create table if not exists case_studies (
  slug text primary key,
  title text not null,
  client text,
  year int,
  category text,
  excerpt text,
  cover text,
  gallery text[],
  challenge text,
  approach text,
  outcome text,
  phases jsonb,
  services text[],
  metrics jsonb,
  featured boolean default false
);

-- Posts del blog
create table if not exists posts (
  slug text primary key,
  title text not null,
  excerpt text,
  date date,
  reading_time int,
  category text,
  cover text,
  author text,
  content text
);

-- Clientes
create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique,
  company text,
  phone text,
  created_at timestamptz default now()
);

-- Solicitudes de proyecto
create table if not exists project_requests (
  id text primary key default 'JPM-' || extract(year from now())::text || '-' ||
    lpad(nextval('project_request_seq')::text, 4, '0'),
  name text not null,
  email text not null,
  phone text,
  company text,
  service text,
  budget text,
  timeline text,
  message text,
  files text[],
  status request_status default 'nueva',
  created_at timestamptz default now()
);

create sequence if not exists project_request_seq;

-- Proyectos (gestionados desde el dashboard)
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  code text unique,
  title text not null,
  client_id uuid references clients(id),
  status request_status default 'en_produccion',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Testimonios
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  company text,
  quote text,
  avatar text
);

-- updated_at trigger
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_projects_updated on projects;
create trigger trg_projects_updated
  before update on projects
  for each row execute function set_updated_at();

-- Row Level Security
alter table profiles enable row level security;
alter table services enable row level security;
alter table case_studies enable row level security;
alter table posts enable row level security;
alter table clients enable row level security;
alter table project_requests enable row level security;
alter table projects enable row level security;
alter table testimonials enable row level security;

-- Lectura pública para contenido
create policy "public read services" on services for select using (true);
create policy "public read case_studies" on case_studies for select using (true);
create policy "public read posts" on posts for select using (true);
create policy "public read testimonials" on testimonials for select using (true);

-- Inserción anónima de solicitudes (formulario público)
create policy "anon insert requests" on project_requests for insert to anon, authenticated with check (true);

-- El dueño gestiona todo lo demás (ajustar con tu auth)
create policy "owner manage" on clients for all using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "owner manage requests" on project_requests for all using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "owner manage projects" on projects for all using (auth.uid() is not null) with check (auth.uid() is not null);

-- Storage: bucket media con carpeta uploads accesible anónimamente para subir
insert into storage.buckets (id, name, public) values ('media', 'media', true)
  on conflict (id) do nothing;

create policy "public read media" on storage.objects for select using (bucket_id = 'media');
create policy "anon upload media" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = 'uploads');
