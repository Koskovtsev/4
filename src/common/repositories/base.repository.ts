export interface PaginatedResult<TEntity> {
  items: TEntity[];
  total: number;
  page: number;
  limit: number;
}

export abstract class BaseRepository<
  TEntity,
  TCreateDto,
  TUpdateDto = Partial<TCreateDto>,
> {
  abstract create(dto: TCreateDto): Promise<number>;

  abstract findPaginated(
    page: number,
    limit: number,
  ): Promise<PaginatedResult<TEntity>>;

  abstract findById(id: number): Promise<TEntity | null>;

  abstract update(id: number, dto: TUpdateDto): Promise<TEntity | null>;

  abstract remove(id: number): Promise<boolean>;

  abstract setImageKey(id: number, key: string | null): Promise<void>;
}
