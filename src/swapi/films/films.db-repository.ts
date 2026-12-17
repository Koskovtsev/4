import { Injectable } from '@nestjs/common';
import {
  BaseRepository,
  PaginatedResult,
} from '../../common/repositories/base.repository.js';
import { FilmEntity } from './entities/film.entity.js';
import { CreateFilmDto } from './dto/create-film.dto.js';
import { UpdateFilmDto } from './dto/update-film.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonEntity } from '../people/entities/person.entity.js';
import { PlanetEntity } from '../planets/entities/planet.entity.js';

@Injectable()
export class TypeOrmFilmRepository extends BaseRepository<
  FilmEntity,
  CreateFilmDto,
  UpdateFilmDto
> {
  constructor(
    @InjectRepository(FilmEntity)
    private readonly repo: Repository<FilmEntity>,
  ) {
    super();
  }

  async create(dto: CreateFilmDto): Promise<number> {
    const { characters: peopleIds, planets: planetIds, ...filmData } = dto;

    const film = this.repo.create({
      ...filmData,
      characters: peopleIds?.map((id) => ({ id }) as PersonEntity) ?? [],
      planets: planetIds?.map((id) => ({ id }) as PlanetEntity) ?? [],
    });
    const saved = await this.repo.save(film);
    return saved.id;
  }

  async findPaginated(
    page: number,
    limit: number,
  ): Promise<PaginatedResult<FilmEntity>> {
    const startIndex = (page - 1) * limit;
    const [film, total] = await this.repo.findAndCount({
      loadRelationIds: true,
      order: { id: 'ASC' },
      skip: startIndex,
      take: limit,
    });

    return {
      items: film,
      total,
      page,
      limit,
    };
  }

  async findById(id: number): Promise<FilmEntity | null> {
    return await this.repo.findOne({
      where: { id },
      loadRelationIds: true,
    });
  }
  async update(id: number, dto: UpdateFilmDto): Promise<FilmEntity | null> {
    const { characters: peopleIds, ...filmData } = dto;
    const film = await this.findById(id);
    if (!film) return null;
    if (peopleIds !== undefined) {
      film.characters = peopleIds.map(
        (personId) => ({ id: personId }) as PersonEntity,
      );
    }
    return await this.repo.save(Object.assign(film, filmData));
  }

  async remove(id: number): Promise<boolean> {
    const res = await this.repo.delete(id);
    return (res.affected ?? 0) > 0;
  }
  async setImageKey(id: number, key: string | null): Promise<void> {
    await this.repo.update(id, { imageKey: key });
  }
}
