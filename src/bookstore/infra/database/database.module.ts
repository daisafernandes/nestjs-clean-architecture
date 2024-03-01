import { Module } from '@nestjs/common';
import { AuthorRepository } from '../../application/repositories/author.repository';
import { BookRepository } from '../../application/repositories/book.repository';
import { PrismaService } from './prisma/prisma.service';
import { AuthorPrismaRepository } from './prisma/repositories/author-prisma.repository';
import { BookPrismaRepository } from './prisma/repositories/book-prisma.repository';

@Module({
  providers: [
    PrismaService,
    {
      provide: BookRepository,
      useClass: BookPrismaRepository,
    },
    {
      provide: AuthorRepository,
      useClass: AuthorPrismaRepository,
    },
  ],
  exports: [
    {
      provide: BookRepository,
      useClass: BookPrismaRepository,
    },
    {
      provide: AuthorRepository,
      useClass: AuthorPrismaRepository,
    },
  ],
})
export class DatabaseModule {}
