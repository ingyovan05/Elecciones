import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Departamento } from './entities/departamento.entity.js';
import { Municipio } from './entities/municipio.entity.js';
import { CorrientePolitica } from './entities/corriente.entity.js';
import { Persona } from './entities/persona.entity.js';
import { PersonasService } from './personas/personas.service.js';
import { PersonasController } from './personas/personas.controller.js';
import { ResumenController } from './resumen/resumen.controller.js';
import { CatalogosController } from './catalogos/catalogos.controller.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      autoLoadEntities: true,
      synchronize: false,
      logging: false,
    }),
    TypeOrmModule.forFeature([Departamento, Municipio, CorrientePolitica, Persona]),
  ],
  controllers: [PersonasController, ResumenController, CatalogosController],
  providers: [PersonasService],
})
export class AppModule {}

