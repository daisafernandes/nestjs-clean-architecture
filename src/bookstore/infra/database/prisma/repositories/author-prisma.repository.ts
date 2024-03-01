/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable } from '@nestjs/common';
import { Author } from '../../../../application/entities/author.entity';
import { AuthorRepository } from '../../../../application/repositories/author.repository';
import { AuthorPrismaMapper } from '../mappers/author-prisma.mapper';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AuthorPrismaRepository extends AuthorRepository {
  constructor(private readonly prismaService: PrismaService) {
    super();
  }

  async getAll(): Promise<Author[]> {
    return this.prismaService.author.findMany();
  }

  async update(id: string, author: Author): Promise<Author> {
    const data = AuthorPrismaMapper.toPrisma(author);

    return this.prismaService.author.update({
      where: {
        id,
      },
      data,
    });
  }
}
