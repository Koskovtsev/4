import { Module } from '@nestjs/common';
import { PeopleService } from './people.service.js';
import { PeopleController } from './people.controller.js';
import { PeopleRepository } from './people.repository.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonEntity } from './entities/person.entity.js';
import { TypeORMPeopleRepository } from './people.db-repository.js';

@Module({
  controllers: [PeopleController],
  providers: [
    PeopleService,
    { provide: PeopleRepository, useClass: TypeORMPeopleRepository },
  ],
  imports: [TypeOrmModule.forFeature([PersonEntity])],
})
export class PeopleModule {}
