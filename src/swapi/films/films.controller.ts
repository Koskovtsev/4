import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { FilmsService } from './films.service.js';
import { CreateFilmDto } from './dto/create-film.dto.js';
import { UpdateFilmDto } from './dto/update-film.dto.js';
import { PaginatedResult } from '../../common/repositories/base.repository.js';
import { FilmEntity } from './entities/film.entity.js';
import { PositiveIntPipe } from '../../common/pipes/positive-int.pipe.js';

@Controller('films')
export class FilmsController {
  constructor(private readonly filmsService: FilmsService) {}

  @Post()
  async create(@Body() createFilmDto: CreateFilmDto): Promise<{ id: number }> {
    const id = await this.filmsService.create(createFilmDto);
    return { id };
  }

  @Get()
  async findAll(): Promise<PaginatedResult<FilmEntity>> {
    return await this.filmsService.findAll(1, 10);
  }

  @Get(':id')
  async findOne(@Param('id', PositiveIntPipe) id: number): Promise<FilmEntity> {
    return await this.filmsService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', PositiveIntPipe) id: number,
    @Body() updateFilmDto: UpdateFilmDto,
  ): Promise<FilmEntity> {
    return await this.filmsService.update(id, updateFilmDto);
  }

  @Delete(':id')
  async remove(@Param('id', PositiveIntPipe) id: number): Promise<boolean> {
    return await this.filmsService.remove(id);
  }
}
