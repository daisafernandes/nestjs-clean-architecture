import { Book as BookPrisma } from '@prisma/client';
import { Book } from '../../../../application/entities/book.entity';
export class BookPrismaMapper {
  public static toPrisma(book: Book): BookPrisma {
    return {
      id: book.id,
      title: book.title,
      description: book.description,
    };
  }

  public static toEntity(bookPrismaData: BookPrisma): Book {
    return new Book(
      bookPrismaData.title,
      bookPrismaData.description,
      bookPrismaData.id,
    );
  }
}
