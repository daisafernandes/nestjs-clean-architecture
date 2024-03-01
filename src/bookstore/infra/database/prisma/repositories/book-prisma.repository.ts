/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable } from '@nestjs/common';
import { Book } from '../../../../application/entities/book.entity';
import { BookRepository } from '../../../../application/repositories/book.repository';
import { BookPrismaMapper } from '../mappers/book-prisma.mapper';
import { PrismaService } from '../prisma.service';

@Injectable()
export class BookPrismaRepository extends BookRepository {
  constructor(private readonly prismaService: PrismaService) {
    super();
  }

  async create(book: Book): Promise<Book> {
    const bookPrismaData = BookPrismaMapper.toPrisma(book);

    return this.prismaService.book.create({
      data: bookPrismaData,
    });
  }

  async getAll(): Promise<Book[]> {
    const bookPrismData = await this.prismaService.book.findMany();

    return bookPrismData.map(BookPrismaMapper.toEntity);
  }
}
