import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Departamento } from './departamento.entity.js';
import { Municipio } from './municipio.entity.js';
import { CorrientePolitica } from './corriente.entity.js';

@Entity({ name: 'personas' })
export class Persona {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 30, unique: true })
  cedula!: string;

  @Column({ name: 'primer_nombre', type: 'text' })
  primerNombre!: string;

  @Column({ name: 'segundo_nombre', type: 'text', nullable: true })
  segundoNombre?: string | null;

  @Column({ name: 'primer_apellido', type: 'text' })
  primerApellido!: string;

  @Column({ name: 'segundo_apellido', type: 'text', nullable: true })
  segundoApellido?: string | null;

  @Index()
  @Column({ type: 'text' })
  genero!: 'M' | 'F' | 'O';

  @Column({ name: 'fecha_nacimiento', type: 'date' })
  fechaNacimiento!: string; // yyyy-mm-dd

  @ManyToOne(() => Departamento, { nullable: false })
  @JoinColumn({ name: 'departamento_id' })
  departamento!: Departamento;

  @ManyToOne(() => Municipio, { nullable: false })
  @JoinColumn({ name: 'municipio_id' })
  municipio!: Municipio;

  @Column({ type: 'varchar', length: 20, nullable: true })
  celular?: string | null;

  @Column({ name: 'autoriza_tratamiento', type: 'boolean', default: false })
  autorizaTratamiento!: boolean;

  @Column({ name: 'piensa_votar', type: 'boolean', nullable: true })
  piensaVotar?: boolean | null;

  @ManyToOne(() => CorrientePolitica, { nullable: true })
  @JoinColumn({ name: 'corriente_politica_id' })
  corrientePolitica?: CorrientePolitica | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}

