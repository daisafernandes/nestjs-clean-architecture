import { Injectable } from '@nestjs/common';
import { Book } from '../../entities/book.entity';
import { BookRepository } from '../../repositories/book.repository';
import { IUseCase } from '../usecase';

@Injectable()
export class GetBookUseCase implements IUseCase<Book[]> {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(): Promise<Book[]> {
    return this.bookRepository.getAll();
  }
}
