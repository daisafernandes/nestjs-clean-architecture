import { Author as AuthorPrisma } from '@prisma/client';
import { Author } from '../../../../application/entities/author.entity';

export class AuthorPrismaMapper {
  public static toPrisma(author: Author): AuthorPrisma {
    return {
      id: author.id,
      name: author.name,
      type: author.type,
    };
  }

  public static toEntity(data: AuthorPrisma): Author {
    return new Author(data.name, data.type, data.id);
  }
}
