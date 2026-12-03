import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('people')
export class PersonEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'int', nullable: true })
  height: number | null;

  @Column({ type: 'float', nullable: true })
  mass: number | null;

  @Column()
  hair_color: string;

  @Column()
  skin_color: string;

  @Column()
  eye_color: string;

  @Column()
  birth_year: string;

  @Column()
  gender: string;

  @Column()
  homeworld: string;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  films: string[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  species: string[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  vehicles: string[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  starships: string[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  edited_at: Date;
}
