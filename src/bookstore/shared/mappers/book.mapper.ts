import { Book } from '../../application/entities/book.entity';
import { BookDto } from '../dto/book/book.dto';

export class BookMapper {
  static toDto(entity: Book) {
    const { id, title, description } = entity;
    const dto: BookDto = {
      id,
      title,
      description,
    };
    return dto;
  }
  static toEntity(dto: BookDto) {
    const { title, description } = dto;
    const entity: Book = {
      title,
      description,
    };
    return entity;
  }
}
