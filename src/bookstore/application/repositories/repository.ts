//Classe abstrata apenas para se basear em como construir seu Repository, não tendo a necessidade de ter todos os métodos

export abstract class Repository<TEntity> {
  abstract create(data: TEntity): Promise<TEntity>;
  abstract update(id: string, data: TEntity): Promise<TEntity>;
  abstract patch(id: string, data: Partial<TEntity>): Promise<TEntity>;
  abstract getById(id: string): Promise<TEntity>;
  abstract getAll(): Promise<TEntity[]>;
  abstract getOne(filter: Partial<TEntity>): Promise<TEntity>;
  abstract getMany(filter: Partial<TEntity>): Promise<TEntity[]>;
  abstract delete(id: string): Promise<void>;
}
