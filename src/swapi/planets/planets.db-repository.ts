import { Injectable } from '@nestjs/common';
import {
  BaseRepository,
  PaginatedResult,
} from '../../common/repositories/base.repository.js';
import { PlanetEntity } from './entities/planet.entity.js';
import { CreatePlanetDto } from './dto/create-planet.dto.js';
import { UpdatePlanetDto } from './dto/update-planet.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FilmEntity } from '../films/entities/film.entity.js';
import { PersonEntity } from '../people/entities/person.entity.js';

@Injectable()
export class TypeOrmPlanetRepository extends BaseRepository<
  PlanetEntity,
  CreatePlanetDto,
  UpdatePlanetDto
> {
  setImageKey(id: number, key: string | null): Promise<void> {
    throw new Error('Method not implemented.');
  }
  constructor(
    @InjectRepository(PlanetEntity)
    private readonly repo: Repository<PlanetEntity>,
  ) {
    super();
  }

  async create(dto: CreatePlanetDto): Promise<number> {
    const { films: filmIds, residents: personIds, ...planetData } = dto;
    const planet = this.repo.create({
      ...planetData,
      films: filmIds?.map((id) => ({ id }) as FilmEntity) ?? [],
      residents: personIds?.map((id) => ({ id }) as PersonEntity) ?? [],
    });
    const saved = await this.repo.save(planet);
    return saved.id;
  }

  async findPaginated(
    page: number,
    limit: number,
  ): Promise<PaginatedResult<PlanetEntity>> {
    const startIndex = (page - 1) * limit;
    const [planet, total] = await this.repo.findAndCount({
      loadRelationIds: true,
      order: { id: 'ASC' },
      skip: startIndex,
      take: limit,
    });
    return {
      items: planet,
      total,
      page,
      limit,
    };
  }

  async findById(id: number): Promise<PlanetEntity | null> {
    return await this.repo.findOne({
      where: { id },
      loadRelationIds: true,
    });
  }
  update(id: number, dto: UpdatePlanetDto): Promise<PlanetEntity | null> {
    throw new Error('Method not implemented.');
  }
  remove(id: number): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
}
