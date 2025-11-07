-- Clean and recreate schema with department/municipality codes

-- Drop in dependency order
drop table if exists personas cascade;
drop table if exists municipios cascade;
drop table if exists corrientes_politicas cascade;
drop table if exists departamentos cascade;

-- Departamentos (codigo 2 chars)
create table departamentos (
  id serial primary key,
  codigo varchar(2) not null unique,
  nombre text not null unique
);

-- Municipios (codigo 5 chars)
create table municipios (
  id serial primary key,
  codigo varchar(5) not null unique,
  departamento_id int not null references departamentos(id),
  nombre text not null,
  unique (departamento_id, nombre)
);
create index idx_municipios_depto on municipios(departamento_id);

-- Corrientes políticas
create table corrientes_politicas (
  id serial primary key,
  nombre text not null unique
);

-- Personas
create table personas (
  id serial primary key,
  cedula varchar(30) not null unique,
  primer_nombre text not null,
  segundo_nombre text,
  primer_apellido text not null,
  segundo_apellido text,
  genero text not null check (genero in ('M','F','O')),
  fecha_nacimiento date not null,
  departamento_id int not null references departamentos(id),
  municipio_id int not null references municipios(id),
  celular varchar(20),
  autoriza_tratamiento boolean not null default false,
  piensa_votar boolean,
  corriente_politica_id int references corrientes_politicas(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_personas_depto on personas(departamento_id);
create index idx_personas_muni on personas(municipio_id);
create index idx_personas_corriente on personas(corriente_politica_id);
create index idx_personas_genero on personas(genero);

-- Trigger to auto-update updated_at
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists personas_set_updated_at on personas;
create trigger personas_set_updated_at
before update on personas
for each row execute procedure set_updated_at();

-- Seed departamentos exactos (código 2 caracteres)
insert into departamentos (codigo, nombre) values
('05','ANTIOQUIA'),
('08','ATLANTICO'),
('11','BOGOTA'),
('13','BOLIVAR'),
('15','BOYACA'),
('17','CALDAS'),
('18','CAQUETA'),
('19','CAUCA'),
('20','CESAR'),
('23','CORDOBA'),
('25','CUNDINAMARCA'),
('27','CHOCO'),
('41','HUILA'),
('44','LA GUAJIRA'),
('47','MAGDALENA'),
('50','META'),
('52','NARIÑO'),
('54','NORTE SANTANDER'),
('63','QUINDIO'),
('66','RISARALDA'),
('68','SANTANDER'),
('70','SUCRE'),
('73','TOLIMA'),
('76','VALLE'),
('81','ARAUCA'),
('85','CASANARE'),
('86','PUTUMAYO'),
('88','SAN ANDRES'),
('91','AMAZONAS'),
('94','GUAINIA'),
('95','GUAVIARE'),
('97','VAUPES'),
('99','VICHADA');
