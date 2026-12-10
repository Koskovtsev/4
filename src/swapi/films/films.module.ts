import { Module } from '@nestjs/common';
import { FilmsService } from './films.service.js';
import { FilmsController } from './films.controller.js';
import { BaseRepository } from '../../common/repositories/base.repository.js';
import { TypeOrmFilmRepository } from './films.db-repository.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FilmEntity } from './entities/film.entity.js';

@Module({
  controllers: [FilmsController],
  providers: [FilmsService, TypeOrmFilmRepository],
  imports: [TypeOrmModule.forFeature([FilmEntity])],
})
export class FilmsModule {}
