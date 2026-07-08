create extension if not exists pgcrypto;

create table if not exists evidencias (
  id uuid primary key default gen_random_uuid(),
  codigo text unique,
  pilar text not null check (pilar in ('Clareza', 'Legibilidade', 'Autoridade', 'Relacionamento', 'Otimização')),
  indicador text not null,
  categoria text,
  problema text not null,
  sintomas text,
  impacto text,
  prioridade text check (prioridade in ('Alta', 'Média', 'Baixa')),
  recomendacao text,
  fundamento text,
  exemplo_positivo text,
  exemplo_negativo text,
  conteudo_relacionado text,
  casos_relacionados text,
  status text default 'Rascunho' check (status in ('Rascunho', 'Validado', 'Arquivado')),
  ultima_revisao date,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists casos (
  id uuid primary key default gen_random_uuid(),
  segmento text not null,
  tipo_projeto text,
  indice_inicial integer,
  indice_final integer,
  principais_problemas text,
  solucoes_aplicadas text,
  resultado_observado text,
  evidencias_relacionadas text,
  observacoes text,
  created_at timestamp with time zone default now()
);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists evidencias_set_updated_at on evidencias;
create trigger evidencias_set_updated_at
before update on evidencias
for each row
execute procedure set_updated_at();

create or replace function set_evidencia_codigo()
returns trigger as $$
declare
  next_number integer;
begin
  if new.codigo is null or length(trim(new.codigo)) = 0 then
    select coalesce(max((regexp_match(codigo, '^CLA-([0-9]+)$'))[1]::integer), 0) + 1
    into next_number
    from evidencias
    where codigo ~ '^CLA-[0-9]+$';

    new.codigo = 'CLA-' || lpad(next_number::text, 3, '0');
  end if;

  return new;
end;
$$ language plpgsql;

drop trigger if exists evidencias_set_codigo on evidencias;
create trigger evidencias_set_codigo
before insert on evidencias
for each row
execute procedure set_evidencia_codigo();

alter table evidencias enable row level security;
alter table casos enable row level security;

drop policy if exists "Usuários autenticados podem ler evidências" on evidencias;
create policy "Usuários autenticados podem ler evidências"
on evidencias for select
to authenticated
using (true);

drop policy if exists "Usuários autenticados podem criar evidências" on evidencias;
create policy "Usuários autenticados podem criar evidências"
on evidencias for insert
to authenticated
with check (true);

drop policy if exists "Usuários autenticados podem atualizar evidências" on evidencias;
create policy "Usuários autenticados podem atualizar evidências"
on evidencias for update
to authenticated
using (true)
with check (true);

drop policy if exists "Usuários autenticados podem excluir evidências" on evidencias;
create policy "Usuários autenticados podem excluir evidências"
on evidencias for delete
to authenticated
using (true);

drop policy if exists "Usuários autenticados podem ler casos" on casos;
create policy "Usuários autenticados podem ler casos"
on casos for select
to authenticated
using (true);

drop policy if exists "Usuários autenticados podem criar casos" on casos;
create policy "Usuários autenticados podem criar casos"
on casos for insert
to authenticated
with check (true);

drop policy if exists "Usuários autenticados podem atualizar casos" on casos;
create policy "Usuários autenticados podem atualizar casos"
on casos for update
to authenticated
using (true)
with check (true);

drop policy if exists "Usuários autenticados podem excluir casos" on casos;
create policy "Usuários autenticados podem excluir casos"
on casos for delete
to authenticated
using (true);
