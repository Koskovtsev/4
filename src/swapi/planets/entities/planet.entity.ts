import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { PersonEntity } from '../../people/entities/person.entity.js';
import { FilmEntity } from '../../films/entities/film.entity.js';

@Entity('planets')
export class PlanetEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  rotation_period: number;

  @Column()
  orbital_period: number;

  @Column()
  diameter: number;

  @Column()
  climate: string;

  @Column()
  gravity: string;

  @Column()
  terrain: string;

  @Column()
  surface_water: number;

  @Column()
  population: number;

  @OneToMany(() => PersonEntity, (person) => person.homeworld)
  residents: PersonEntity[];

  @ManyToMany(() => FilmEntity, (film) => film.planets)
  @JoinTable({ name: 'films_planets' })
  films: FilmEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  edited_at: Date;

  @Column({ type: 'varchar', nullable: true })
  imageKey: string | null;
}
