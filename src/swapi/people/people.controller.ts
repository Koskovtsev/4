import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PeopleService } from './people.service.js';
import { CreatePersonDto } from './dto/create-person.dto.js';
import { UpdatePersonDto } from './dto/update-person.dto.js';
import { PersonEntity } from './entities/person.entity.js';
import { PaginatedPeopleResult } from './people.repository.js';
import { PositiveIntPipe } from '../../common/pipes/positive-int.pipe.js';

@Controller('people')
export class PeopleController {
  constructor(private readonly peopleService: PeopleService) {}

  @Post()
  async create(
    @Body() createPersonDto: CreatePersonDto,
  ): Promise<{ id: number }> {
    const id = await this.peopleService.create(createPersonDto);
    return { id };
  }

  @Get()
  async findAll(): Promise<PaginatedPeopleResult> {
    return await this.peopleService.findAll(1, 10);
  }

  @Get(':id')
  async findOne(
    @Param('id', PositiveIntPipe) id: number,
  ): Promise<PersonEntity> {
    return await this.peopleService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', PositiveIntPipe) id: number,
    @Body() updatePersonDto: UpdatePersonDto,
  ): Promise<PersonEntity> {
    return await this.peopleService.update(id, updatePersonDto);
  }

  @Delete(':id')
  async remove(@Param('id', PositiveIntPipe) id: number): Promise<boolean> {
    return await this.peopleService.remove(id);
  }
}
