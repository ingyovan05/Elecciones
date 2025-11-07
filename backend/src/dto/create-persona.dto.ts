import { IsBoolean, IsDateString, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Length, Matches } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreatePersonaDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  primerNombre!: string;

  @IsString()
  @IsOptional()
  @Transform(({ value }) => (value === '' ? undefined : typeof value === 'string' ? value.trim() : value))
  segundoNombre?: string;

  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  primerApellido!: string;

  @IsString()
  @IsOptional()
  @Transform(({ value }) => (value === '' ? undefined : typeof value === 'string' ? value.trim() : value))
  segundoApellido?: string;

  @IsString()
  @Length(4, 30)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @Matches(/^[0-9A-Za-z.-]+$/)
  cedula!: string;

  @IsEnum(['M', 'F', 'O'] as any)
  genero!: 'M' | 'F' | 'O';

  @IsDateString()
  fechaNacimiento!: string; // yyyy-mm-dd

  @IsBoolean()
  autorizaTratamiento!: boolean;

  @IsOptional()
  @IsBoolean()
  piensaVotar?: boolean;

  @IsOptional()
  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsString()
  @Matches(/^\+?[0-9\s-]{7,20}$/)
  celular?: string;

  // IDs de relaciones
  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  departamentoId!: number;

  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  municipioId!: number;

  @IsOptional()
  @Type(() => Number)
  @Transform(({ value }) => (value === '' ? undefined : value))
  corrientePoliticaId?: number;
}
