import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePersonDto } from './dto/create-person.dto.js';
import { UpdatePersonDto } from './dto/update-person.dto.js';
import { PersonEntity } from './entities/person.entity.js';
import {
  PaginatedPeopleResult,
  PeopleRepository,
} from './people.repository.js';

@Injectable()
export class PeopleService {
  constructor(private readonly peopleRepository: PeopleRepository) {}

  async create(dto: CreatePersonDto) {
    return await this.peopleRepository.create(dto);
  }

  async findAll(page = 1, limit = 10): Promise<PaginatedPeopleResult> {
    return await this.peopleRepository.findPaginated(page, limit);
  }

  async findOne(id: number): Promise<PersonEntity> {
    const person = await this.peopleRepository.findById(id);
    if (!person) throw new NotFoundException(`Person with id ${id} not found`);
    return person;
  }

  async update(id: number, dto: UpdatePersonDto): Promise<PersonEntity> {
    const person = await this.peopleRepository.update(id, dto);
    if (!person) throw new NotFoundException(`Person with id ${id} not found`);
    return person;
  }

  async remove(id: number): Promise<boolean> {
    const removed = await this.peopleRepository.remove(id);
    if (!removed) throw new NotFoundException(`Person with id ${id} not found`);
    return removed;
  }
}
