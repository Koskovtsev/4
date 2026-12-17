import { Injectable } from '@nestjs/common';
import { CreatePersonDto } from './dto/create-person.dto.js';
import { UpdatePersonDto } from './dto/update-person.dto.js';
import { PersonEntity } from './entities/person.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FilmEntity } from '../films/entities/film.entity.js';
import {
  BaseRepository,
  PaginatedResult,
} from '../../common/repositories/base.repository.js';
import { PlanetEntity } from '../planets/entities/planet.entity.js';

@Injectable()
export class TypeORMPeopleRepository extends BaseRepository<
  PersonEntity,
  CreatePersonDto,
  UpdatePersonDto
> {
  constructor(
    @InjectRepository(PersonEntity)
    private readonly repo: Repository<PersonEntity>,
  ) {
    super();
  }

  async create(dto: CreatePersonDto): Promise<number> {
    const { films: filmIds, homeworld, ...personData } = dto;

    const person = this.repo.create({
      ...personData,
      films: filmIds?.map((id) => ({ id }) as FilmEntity) ?? [],
      homeworld: { id: homeworld } as PlanetEntity,
    });
    const saved = await this.repo.save(person);
    return saved.id;
  }

  async findPaginated(
    page: number,
    limit: number,
  ): Promise<PaginatedResult<PersonEntity>> {
    const startIndex = (page - 1) * limit;
    const [people, total] = await this.repo.findAndCount({
      loadRelationIds: true,
      order: { id: 'ASC' },
      skip: startIndex,
      take: limit,
    });
    return {
      items: people,
      total,
      page,
      limit,
    };
  }

  async findById(id: number): Promise<PersonEntity | null> {
    return await this.repo.findOne({
      where: { id },
      loadRelationIds: true,
    });
  }

  async update(id: number, dto: UpdatePersonDto): Promise<PersonEntity | null> {
    const { films: filmIds, homeworld, ...personData } = dto;
    const person = await this.findById(id);
    if (!person) return null;
    if (filmIds !== undefined) {
      person.films = filmIds.map((filmId) => ({ id: filmId }) as FilmEntity);
    }
    if (homeworld !== undefined) {
      person.homeworld = { id: homeworld } as PlanetEntity;
    }

    return await this.repo.save(Object.assign(person, personData));
  }
  async remove(id: number): Promise<boolean> {
    const res = await this.repo.delete(id);
    return (res.affected ?? 0) > 0;
  }

  async setImageKey(id: number, key: string | null): Promise<void> {
    await this.repo.update(id, { imageKey: key });
  }
}
