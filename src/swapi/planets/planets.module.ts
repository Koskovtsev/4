import { Module } from '@nestjs/common';
import { PlanetsService } from './planets.service.js';
import { PlanetsController } from './planets.controller.js';
import { BaseRepository } from '../../common/repositories/base.repository.js';
import { TypeOrmPlanetRepository } from './planets.db-repository.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlanetEntity } from './entities/planet.entity.js';
import { StorageModule } from '../../storage/storage.module.js';
import { MulterModule } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';

@Module({
  controllers: [PlanetsController],
  providers: [
    PlanetsService,
    { provide: BaseRepository, useClass: TypeOrmPlanetRepository },
  ],
  imports: [
    TypeOrmModule.forFeature([PlanetEntity]),
    StorageModule,
    MulterModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        limits: {
          fileSize: Number(config.getOrThrow<string>('IMAGE_MAX_SIZE')),
        },
      }),
    }),
  ],
})
export class PlanetsModule {}
