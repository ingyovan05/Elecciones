import { generoLabel } from '../common/genero.js';
import { Controller, Get } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Persona } from '../entities/persona.entity.js';

@Controller('resumen')
export class ResumenController {
  constructor(@InjectRepository(Persona) private personasRepo: Repository<Persona>) {}

  @Get('departamentos')
  async porDepartamentos() {
    const rows = await this.personasRepo
      .createQueryBuilder('p')
      .leftJoin('p.departamento', 'd')
      .select('d.nombre', 'nombre')
      .addSelect('COUNT(*)', 'total')
      .groupBy('d.nombre')
      .orderBy('total', 'DESC')
      .getRawMany();
    return rows;
  }

  @Get('municipios')
  async porMunicipios() {
    const rows = await this.personasRepo
      .createQueryBuilder('p')
      .leftJoin('p.municipio', 'm')
      .leftJoin('p.departamento', 'd')
      .select("d.nombre", 'departamento')
      .addSelect('m.nombre', 'municipio')
      .addSelect('COUNT(*)', 'total')
      .groupBy('d.nombre')
      .addGroupBy('m.nombre')
      .orderBy('total', 'DESC')
      .getRawMany();
    return rows;
  }

  @Get('corrientes')
  async porCorrientes() {
    const rows = await this.personasRepo
      .createQueryBuilder('p')
      .leftJoin('p.corrientePolitica', 'c')
      .select("COALESCE(c.nombre, 'Sin definir')", 'corriente')
      .addSelect('COUNT(*)', 'total')
      .groupBy('c.nombre')
      .orderBy('total', 'DESC')
      .getRawMany();
    return rows;
  }

    @Get('generos')
  async porGeneros() {
    const rows = await this.personasRepo
      .createQueryBuilder('p')
      .select('p.genero', 'genero')
      .addSelect('COUNT(*)', 'total')
      .groupBy('p.genero')
      .getRawMany();
    return rows.map((r: any) => ({ ...r, generoLabel: generoLabel(r.genero) }));
  }
}
