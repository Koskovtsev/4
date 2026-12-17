import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePersonDto } from './dto/create-person.dto.js';
import { UpdatePersonDto } from './dto/update-person.dto.js';
import { PersonEntity } from './entities/person.entity.js';
import {
  PaginatedPersonResponse,
  PeopleRepository,
  PersonResponse,
} from './people.repository.js';
import {
  StorageService,
  UploadableFile,
} from '../../storage/storage.service.js';
import { assertImage } from '../../common/utils/assert-image.js';

@Injectable()
export class PeopleService {
  constructor(
    private readonly peopleRepository: PeopleRepository,
    private readonly storage: StorageService,
  ) {}

  private async getEntity(id: number): Promise<PersonEntity> {
    const person = await this.peopleRepository.findById(id);
    if (!person) throw new NotFoundException(`Person with id ${id} not found`);
    return person;
  }

  private async toResponse(person: PersonEntity): Promise<PersonResponse> {
    const { imageKey, ...rest } = person;
    const imageUrl = imageKey ? await this.storage.getFileUrl(imageKey) : null;
    return { ...rest, imageUrl };
  }

  async create(dto: CreatePersonDto) {
    return await this.peopleRepository.create(dto);
  }

  async findAll(page = 1, limit = 10): Promise<PaginatedPersonResponse> {
    const result = await this.peopleRepository.findPaginated(page, limit);
    const people = await Promise.all(
      result.people.map((person) => this.toResponse(person)),
    );
    return { ...result, people };
  }

  async findOne(id: number): Promise<PersonResponse> {
    return this.toResponse(await this.getEntity(id));
  }

  async update(id: number, dto: UpdatePersonDto): Promise<PersonResponse> {
    const person = await this.peopleRepository.update(id, dto);
    if (!person) throw new NotFoundException(`Person with id ${id} not found`);
    return this.toResponse(person);
  }

  async remove(id: number): Promise<boolean> {
    const person = await this.getEntity(id);
    await this.peopleRepository.remove(id);
    if (person.imageKey) {
      await this.storage.deleteFile(person.imageKey);
    }
    return true;
  }

  async setImage(
    id: number,
    file: UploadableFile,
  ): Promise<{ imageUrl: string }> {
    const person = await this.getEntity(id);
    const { mime, ext } = await assertImage(file.buffer);
    const newKey = await this.storage.uploadFile(
      { ...file, mimetype: mime },
      ext,
      'people',
    );
    await this.peopleRepository.setImageKey(id, newKey);
    if (person.imageKey) {
      await this.storage.deleteFile(person.imageKey);
    }
    return { imageUrl: await this.storage.getFileUrl(newKey) };
  }

  async removeImage(id: number): Promise<void> {
    const person = await this.getEntity(id);
    if (!person.imageKey) return;
    await this.peopleRepository.setImageKey(id, null);
    await this.storage.deleteFile(person.imageKey);
  }
}
