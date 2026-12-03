import { Injectable, NotFoundException } from '@nestjs/common';
import {
  PaginatedPeopleResult,
  PeopleRepository,
} from './people.repository.js';
import { CreatePersonDto } from './dto/create-person.dto.js';
import { UpdatePersonDto } from './dto/update-person.dto.js';
import { PersonEntity } from './entities/person.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class TypeORMPeopleRepository extends PeopleRepository {
  constructor(
    @InjectRepository(PersonEntity)
    private readonly repo: Repository<PersonEntity>,
  ) {
    super();
  }

  async create(dto: CreatePersonDto): Promise<number> {
    const saved = await this.repo.save(this.repo.create(dto));
    return saved.id;
  }

  async findPaginated(
    page: number,
    limit: number,
  ): Promise<PaginatedPeopleResult> {
    const startIndex = (page - 1) * limit;
    const [people, total] = await this.repo.findAndCount({
      order: { id: 'ASC' },
      skip: startIndex,
      take: limit,
    });
    return {
      people,
      total,
      page,
      limit,
    };
  }

  async findById(id: number): Promise<PersonEntity | null> {
    const person = await this.repo.findOneBy({ id });
    return person;
  }

  async update(id: number, dto: UpdatePersonDto): Promise<PersonEntity | null> {
    const person = await this.findById(id);
    if (!person) return null;
    return await this.repo.save(Object.assign(person, dto));
  }
  async remove(id: number): Promise<boolean> {
    const res = await this.repo.delete(id);
    return (res.affected ?? 0) > 0;
  }
}
