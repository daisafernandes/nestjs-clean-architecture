import { Author } from '../entities/author.entity';

export abstract class AuthorRepository {
  abstract getAll(): Promise<Author[]>;
  abstract update(id: string, data: Author): Promise<Author>;
}
