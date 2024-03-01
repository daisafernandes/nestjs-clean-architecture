import { Injectable } from '@nestjs/common';
import { Book } from '../../entities/book.entity';
import { BookRepository } from '../../repositories/book.repository';
import { IUseCase } from '../usecase';

export interface BookRequest {
  title: string;
  description: string;
}

@Injectable()
export class CreateBookUseCase implements IUseCase<Book> {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(bookRequest: BookRequest): Promise<Book> {
    const book = new Book(bookRequest.title, bookRequest.description);
    return this.bookRepository.create(book);
  }
}
