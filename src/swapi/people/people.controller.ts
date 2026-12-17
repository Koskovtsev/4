import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  ParseFilePipe,
  UploadedFile,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';
import { PeopleService } from './people.service.js';
import { CreatePersonDto } from './dto/create-person.dto.js';
import { UpdatePersonDto } from './dto/update-person.dto.js';
import {
  PaginatedPersonResponse,
  PersonResponse,
} from './people.repository.js';
import { PositiveIntPipe } from '../../common/pipes/positive-int.pipe.js';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import type { UploadableFile } from '../../storage/storage.service.js';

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

  @Post(':id/image')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file'],
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  uploadImage(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile(new ParseFilePipe()) file: UploadableFile,
  ) {
    return this.peopleService.setImage(id, file);
  }

  @Delete(':id/image')
  @HttpCode(204)
  removeImage(@Param('id', ParseIntPipe) id: number) {
    return this.peopleService.removeImage(id);
  }

  @Get()
  async findAll(): Promise<PaginatedPersonResponse> {
    return await this.peopleService.findAll(1, 10);
  }

  @Get(':id')
  async findOne(
    @Param('id', PositiveIntPipe) id: number,
  ): Promise<PersonResponse> {
    return await this.peopleService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', PositiveIntPipe) id: number,
    @Body() updatePersonDto: UpdatePersonDto,
  ): Promise<PersonResponse> {
    return await this.peopleService.update(id, updatePersonDto);
  }

  @Delete(':id')
  async remove(@Param('id', PositiveIntPipe) id: number): Promise<boolean> {
    return await this.peopleService.remove(id);
  }
}
