-- Catálogos base
insert into corrientes_politicas (nombre) values
  ('Partido A'),
  ('Partido B'),
  ('Independiente')
on conflict (nombre) do nothing;

-- Departamentos y municipios se insertan en schema.sql
