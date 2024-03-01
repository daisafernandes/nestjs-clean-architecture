import { Book } from '../entities/book.entity';

export abstract class BookRepository {
  abstract create(data: Book): Promise<Book>;
  abstract getAll(): Promise<Book[]>;
}
