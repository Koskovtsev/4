import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { PersonEntity } from '../../people/entities/person.entity.js';
import { PlanetEntity } from '../../planets/entities/planet.entity.js';

@Entity('films')
export class FilmEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'int' })
  episode_id: number;

  @Column({ type: 'text' })
  opening_crawl: string;

  @Column()
  director: string;

  @Column()
  producer: string;

  @Column({ type: 'date' })
  release_date: string;

  @ManyToMany(() => PersonEntity, (person) => person.films)
  characters: PersonEntity[];

  @ManyToMany(() => PlanetEntity, (planet) => planet.films)
  planets: PlanetEntity[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  starships: number[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  vehicles: number[];

  @Column({ type: 'jsonb', default: () => "'[]'" })
  species: number[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  edited_at: Date;

  @Column({ type: 'varchar', nullable: true })
  imageKey: string | null;
}
