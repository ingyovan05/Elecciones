import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Departamento } from '../entities/departamento.entity.js';
import { Municipio } from '../entities/municipio.entity.js';
import { CorrientePolitica } from '../entities/corriente.entity.js';

@Controller()
export class CatalogosController {
  constructor(
    @InjectRepository(Departamento) private deptoRepo: Repository<Departamento>,
    @InjectRepository(Municipio) private muniRepo: Repository<Municipio>,
    @InjectRepository(CorrientePolitica) private corrRepo: Repository<CorrientePolitica>,
  ) {}

  @Get('departamentos')
  async departamentos() {
    return await this.deptoRepo.find({ order: { nombre: 'ASC' } });
  }

  @Get('municipios')
  async municipios(@Query('departamento_id') departamentoId?: string) {
    if (departamentoId) {
      return await this.muniRepo.find({
        where: { departamento: { id: Number(departamentoId) } },
        relations: ['departamento'],
        order: { nombre: 'ASC' },
      });
    }
    return await this.muniRepo.find({ order: { nombre: 'ASC' } });
  }

  @Get('corrientes')
  async corrientes() {
    return await this.corrRepo.find({ order: { nombre: 'ASC' } });
  }
}

