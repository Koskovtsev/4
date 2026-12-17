import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { FilmEntity } from '../../films/entities/film.entity.js';
import { PlanetEntity } from '../../planets/entities/planet.entity.js';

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

  @ManyToOne(() => PlanetEntity, (planet) => planet.residents)
  homeworld: PlanetEntity;

  @ManyToMany(() => FilmEntity, (film) => film.characters)
  @JoinTable({ name: 'films_people' })
  films: FilmEntity[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  species: number[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  vehicles: number[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  starships: number[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  edited_at: Date;

  @Column({ type: 'varchar', nullable: true })
  imageKey: string | null;
}
