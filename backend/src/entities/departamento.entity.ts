import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Municipio } from './municipio.entity.js';

@Entity({ name: 'departamentos' })
export class Departamento {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 2, unique: true })
  codigo!: string;

  @Column({ type: 'text', unique: true })
  nombre!: string;

  @OneToMany(() => Municipio, (m) => m.departamento)
  municipios!: Municipio[];
}
