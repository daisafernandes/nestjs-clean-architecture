import { ApiProperty } from '@nestjs/swagger';
import { BookDto } from './book.dto';

export class GetBooksDto {
  @ApiProperty({ isArray: true, type: BookDto })
  books: BookDto[];
}
