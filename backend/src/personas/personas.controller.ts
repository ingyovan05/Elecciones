import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { PersonasService } from './personas.service.js';
import { CreatePersonaDto } from '../dto/create-persona.dto.js';

@Controller('personas')
export class PersonasController {
  constructor(private readonly service: PersonasService) {}

  @Post()
  async createOrUpdate(@Body() dto: CreatePersonaDto) {
    const result = await this.service.upsertByCedula(dto);
    return { data: result };
  }

  @Get()
  async list(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query() filters?: any,
  ) {
    const p = page ? Number(page) : 1;
    const l = limit ? Number(limit) : 10;
    const result = await this.service.findAll(filters || {}, p, l);
    return result;
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    const result = await this.service.findOne(Number(id));
    return { data: result };
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: CreatePersonaDto) {
    const result = await this.service.update(Number(id), dto);
    return { data: result };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.service.remove(Number(id));
  }
}

