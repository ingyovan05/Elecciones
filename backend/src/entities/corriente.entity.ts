import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'corrientes_politicas' })
export class CorrientePolitica {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'text', unique: true })
  nombre!: string;
}

