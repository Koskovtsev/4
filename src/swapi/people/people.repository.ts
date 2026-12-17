import { CreatePersonDto } from './dto/create-person.dto.js';
import { UpdatePersonDto } from './dto/update-person.dto.js';
import { PersonEntity } from './entities/person.entity.js';

export interface PaginatedPeopleResult {
  people: PersonEntity[];
  total: number;
  page: number;
  limit: number;
}
export type PersonResponse = Omit<PersonEntity, 'imageKey'> & {
  imageUrl: string | null;
};

export type PaginatedPersonResponse = Omit<PaginatedPeopleResult, 'people'> & {
  people: PersonResponse[];
};

export abstract class PeopleRepository {
  abstract create(dto: CreatePersonDto): Promise<number>;

  abstract findPaginated(
    page: number,
    limit: number,
  ): Promise<PaginatedPeopleResult>;
  abstract findById(id: number): Promise<PersonEntity | null>;

  abstract update(
    id: number,
    dto: UpdatePersonDto,
  ): Promise<PersonEntity | null>;

  abstract remove(id: number): Promise<boolean>;

  abstract setImageKey(id: number, key: string | null): Promise<void>;
}
