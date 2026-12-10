import { Injectable, NotFoundException } from '@nestjs/common';
import { FilmEntity } from './entities/film.entity.js';
import { CreateFilmDto } from './dto/create-film.dto.js';
import { UpdateFilmDto } from './dto/update-film.dto.js';
import { PaginatedResult } from '../../common/repositories/base.repository.js';
import { TypeOrmFilmRepository } from './films.db-repository.js';

@Injectable()
export class FilmsService {
  constructor(private readonly filmRepository: TypeOrmFilmRepository) {}

  async create(createFilmDto: CreateFilmDto): Promise<number> {
    return await this.filmRepository.create(createFilmDto);
  }

  async findAll(page = 1, limit = 10): Promise<PaginatedResult<FilmEntity>> {
    return await this.filmRepository.findPaginated(page, limit);
  }

  async findOne(id: number): Promise<FilmEntity> {
    const film = await this.filmRepository.findById(id);
    if (!film) throw new NotFoundException(`Film with id ${id} not found`);
    return film;
  }

  async update(id: number, updateFilmDto: UpdateFilmDto): Promise<FilmEntity> {
    const film = await this.filmRepository.update(id, updateFilmDto);
    if (!film) throw new NotFoundException(`Film with id ${id} not found`);
    return film;
  }

  async remove(id: number): Promise<boolean> {
    const removed = await this.filmRepository.remove(id);
    if (!removed) throw new NotFoundException(`Film with id ${id} not found`);
    return removed;
  }
}
