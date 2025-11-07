import { generoLabel } from '../common/genero.js';
import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Persona } from '../entities/persona.entity.js';
import { Departamento } from '../entities/departamento.entity.js';
import { Municipio } from '../entities/municipio.entity.js';
import { CorrientePolitica } from '../entities/corriente.entity.js';
import { CreatePersonaDto } from '../dto/create-persona.dto.js';

@Injectable()
export class PersonasService {
  constructor(
    @InjectRepository(Persona) private personasRepo: Repository<Persona>,
    @InjectRepository(Departamento) private deptoRepo: Repository<Departamento>,
    @InjectRepository(Municipio) private muniRepo: Repository<Municipio>,
    @InjectRepository(CorrientePolitica) private corrRepo: Repository<CorrientePolitica>,
  ) {}

  async upsertByCedula(dto: CreatePersonaDto) {
    const departamento = await this.deptoRepo.findOneByOrFail({ id: dto.departamentoId });
    const municipio = await this.muniRepo.findOneByOrFail({ id: dto.municipioId });
    const corriente = dto.corrientePoliticaId
      ? await this.corrRepo.findOneBy({ id: dto.corrientePoliticaId })
      : null;

    const existing = await this.personasRepo.findOne({ where: { cedula: dto.cedula } });
    if (existing) {
      // Cuando se intenta crear una nueva persona con cÃ©dula existente, informamos conflicto
      throw new ConflictException({ code: 'ALREADY_EXISTS', id: existing.id, message: 'La cÃ©dula ya estÃ¡ registrada.' });
    }

    const persona = this.personasRepo.create({
      cedula: dto.cedula,
      primerNombre: dto.primerNombre,
      segundoNombre: dto.segundoNombre ?? null,
      primerApellido: dto.primerApellido,
      segundoApellido: dto.segundoApellido ?? null,
      genero: dto.genero,
      fechaNacimiento: dto.fechaNacimiento,
      departamento,
      municipio,
      celular: dto.celular ?? null,
      autorizaTratamiento: dto.autorizaTratamiento,
      piensaVotar: dto.piensaVotar ?? null,
      corrientePolitica: corriente ?? null,
    });
    return await this.personasRepo.save(persona);
  }

  async findAll(filters: any, page = 1, limit = 10) {
    const qb = this.personasRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.departamento', 'd')
      .leftJoinAndSelect('p.municipio', 'm')
      .leftJoinAndSelect('p.corrientePolitica', 'c');

    if (filters.cedula) qb.andWhere('p.cedula ILIKE :cedula', { cedula: `%${filters.cedula}%` });
    if (filters.genero) qb.andWhere('p.genero = :genero', { genero: filters.genero });
    if (filters.departamentoId) qb.andWhere('d.id = :depto', { depto: Number(filters.departamentoId) });
    if (filters.municipioId) qb.andWhere('m.id = :muni', { muni: Number(filters.municipioId) });
    if (filters.corrientePoliticaId) qb.andWhere('c.id = :corr', { corr: Number(filters.corrientePoliticaId) });
    if (filters.nombre) {
      qb.andWhere(
        "concat(p.primerNombre,' ',coalesce(p.segundoNombre,''),' ',p.primerApellido,' ',coalesce(p.segundoApellido,'')) ILIKE :n",
        { n: `%${filters.nombre}%` },
      );
    }

    const total = await qb.getCount();
    const items = await qb
      .orderBy('p.createdAt', 'DESC')
      .offset((page - 1) * limit)
      .limit(limit)
      .getMany();

    const mapped = items.map((p: any) => ({...p, generoLabel: generoLabel((p as any).genero)}));
    return { items: mapped, total, page, limit };
  }

  async findOne(id: number) {
    const p = await this.personasRepo.findOne({
      where: { id },
      relations: ['departamento', 'municipio', 'corrientePolitica'],
    });
    return p ? ({ ...p, generoLabel: generoLabel((p as any).genero) } as any) : null;
  }

  async update(id: number, dto: CreatePersonaDto) {
    const persona = await this.personasRepo.findOneByOrFail({ id });
    const departamento = await this.deptoRepo.findOneByOrFail({ id: dto.departamentoId });
    const municipio = await this.muniRepo.findOneByOrFail({ id: dto.municipioId });
    const corriente = dto.corrientePoliticaId
      ? await this.corrRepo.findOneBy({ id: dto.corrientePoliticaId })
      : null;

    Object.assign(persona, {
      cedula: dto.cedula,
      primerNombre: dto.primerNombre,
      segundoNombre: dto.segundoNombre ?? null,
      primerApellido: dto.primerApellido,
      segundoApellido: dto.segundoApellido ?? null,
      genero: dto.genero,
      fechaNacimiento: dto.fechaNacimiento,
      departamento,
      municipio,
      celular: dto.celular ?? null,
      autorizaTratamiento: dto.autorizaTratamiento,
      piensaVotar: dto.piensaVotar ?? null,
      corrientePolitica: corriente ?? null,
    });
    return await this.personasRepo.save(persona);
  }

  async remove(id: number) {
    await this.personasRepo.delete(id);
    return { success: true };
  }
}



