import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Departamento } from './entities/departamento.entity.js';
import dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Ensure schema and seed departamentos (codigo 2 chars, nombre exacto)
  try {
    const ds = app.get(DataSource);
    // Add columns if not exist
    await ds.query(`ALTER TABLE IF EXISTS departamentos ADD COLUMN IF NOT EXISTS codigo varchar(2);`);
    await ds.query(`CREATE UNIQUE INDEX IF NOT EXISTS uq_departamentos_codigo ON departamentos(codigo);`);
    await ds.query(`ALTER TABLE IF EXISTS municipios ADD COLUMN IF NOT EXISTS codigo varchar(5);`);
    await ds.query(`CREATE UNIQUE INDEX IF NOT EXISTS uq_municipios_codigo ON municipios(codigo);`);

    const deptoRepo = app.get<Repository<Departamento>>(getRepositoryToken(Departamento));
    const lista = [
      ['05','ANTIOQUIA'],
      ['08','ATLANTICO'],
      ['11','BOGOTA'],
      ['13','BOLIVAR'],
      ['15','BOYACA'],
      ['17','CALDAS'],
      ['18','CAQUETA'],
      ['19','CAUCA'],
      ['20','CESAR'],
      ['23','CORDOBA'],
      ['25','CUNDINAMARCA'],
      ['27','CHOCO'],
      ['41','HUILA'],
      ['44','LA GUAJIRA'],
      ['47','MAGDALENA'],
      ['50','META'],
      ['52','NARIÑO'],
      ['54','NORTE SANTANDER'],
      ['63','QUINDIO'],
      ['66','RISARALDA'],
      ['68','SANTANDER'],
      ['70','SUCRE'],
      ['73','TOLIMA'],
      ['76','VALLE'],
      ['81','ARAUCA'],
      ['85','CASANARE'],
      ['86','PUTUMAYO'],
      ['88','SAN ANDRES'],
      ['91','AMAZONAS'],
      ['94','GUAINIA'],
      ['95','GUAVIARE'],
      ['97','VAUPES'],
      ['99','VICHADA'],
    ] as const;

    // Upsert por codigo
    for (const [codigo, nombre] of lista) {
      await ds.query(
        `INSERT INTO departamentos (codigo, nombre) VALUES ($1, $2)
         ON CONFLICT (codigo) DO UPDATE SET nombre = EXCLUDED.nombre`,
        [codigo, nombre],
      );
    }
    // eslint-disable-next-line no-console
    console.log('Departamentos asegurados/actualizados');
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('Schema/seed departamentos: advertencia:', e instanceof Error ? e.message : e);
  }

  const port = process.env.API_PORT ? Number(process.env.API_PORT) : 3000;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`API running on http://localhost:${port}`);
}

bootstrap();

