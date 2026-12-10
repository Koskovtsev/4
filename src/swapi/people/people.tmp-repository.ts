// import { Injectable } from '@nestjs/common';
// import {
//   PaginatedPeopleResult,
//   PeopleRepository,
// } from './people.repository.js';
// import { CreatePersonDto } from './dto/create-person.dto.js';
// import { UpdatePersonDto } from './dto/update-person.dto.js';
// import { PersonEntity } from './entities/person.entity.js';

// @Injectable()
// export class TemporaryPeopleRepository extends PeopleRepository {
//   private people: PersonEntity[] = [];
//   private currentId = 0;

//   create(dto: CreatePersonDto): Promise<number> {
//     this.currentId++;
//     const now = new Date();
//     const person: PersonEntity = {
//       id: this.currentId,
//       ...dto,
//       films: dto.films ?? [],
//       height: dto.height ?? null,
//       mass: dto.mass ?? null,
//       species: dto.species ?? [],
//       vehicles: dto.vehicles ?? [],
//       starships: dto.starships ?? [],
//       created_at: now,
//       edited_at: now,
//     };
//     this.people.push(person);
//     return Promise.resolve(person.id);
//   }

//   findPaginated(page: number, limit: number): Promise<PaginatedPeopleResult> {
//     const startIndex = (page - 1) * limit;
//     const paginatedPeople: PersonEntity[] = this.people.slice(
//       startIndex,
//       startIndex + limit,
//     );

//     return Promise.resolve({
//       people: paginatedPeople,
//       total: this.people.length,
//       page,
//       limit,
//     });
//   }

//   findById(id: number): Promise<PersonEntity | null> {
//     const person = this.people.find((pers) => pers.id === id) ?? null;
//     return Promise.resolve(person);
//   }

//   async update(id: number, dto: UpdatePersonDto): Promise<PersonEntity | null> {
//     const person = await this.findById(id);
//     if (!person) return null;
//     Object.assign(person, dto, { edited_at: new Date() });
//     return Promise.resolve(person);
//   }

//   remove(id: number): Promise<boolean> {
//     const before = this.people.length;
//     this.people = this.people.filter((p) => p.id !== id);
//     return Promise.resolve(this.people.length < before);
//   }
// }
