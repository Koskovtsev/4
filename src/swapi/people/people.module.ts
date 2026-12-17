import { Module } from '@nestjs/common';
import { PeopleService } from './people.service.js';
import { PeopleController } from './people.controller.js';
import { PeopleRepository } from './people.repository.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonEntity } from './entities/person.entity.js';
import { TypeORMPeopleRepository } from './people.db-repository.js';
import { StorageModule } from '../../storage/storage.module.js';
import { MulterModule } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';

@Module({
  controllers: [PeopleController],
  providers: [
    PeopleService,
    { provide: PeopleRepository, useClass: TypeORMPeopleRepository },
  ],
  imports: [
    TypeOrmModule.forFeature([PersonEntity]),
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
export class PeopleModule {}
