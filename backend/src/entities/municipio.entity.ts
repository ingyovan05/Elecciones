import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique, JoinColumn } from 'typeorm';
import { Departamento } from './departamento.entity.js';

@Entity({ name: 'municipios' })
@Unique('uq_municipio_dep_nombre', ['departamento', 'nombre'])
export class Municipio {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 5, unique: true })
  codigo!: string;

  @ManyToOne(() => Departamento, (d) => d.municipios, { nullable: false })
  @JoinColumn({ name: 'departamento_id' })
  // Use a broad type to avoid runtime circular-ref in emitted design:type metadata
  departamento!: any;

  @Column({ type: 'text' })
  nombre!: string;
}
