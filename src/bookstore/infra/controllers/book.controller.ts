import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateBookUseCase } from '../../application/usecases/book/create-book.usecase';
import { GetBookUseCase } from '../../application/usecases/book/get-book.usecase';
import { BookDto } from '../../shared/dto/book/book.dto';
import { CreateBookDto } from '../../shared/dto/book/create-book.dto';
import { GetBooksDto } from '../../shared/dto/book/get-book.dto';
import { BookMapper } from '../../shared/mappers/book.mapper';

@Controller('/books')
export class BookController {
  constructor(
    private readonly createBookUseCase: CreateBookUseCase,
    private readonly getBookUseCase: GetBookUseCase,
  ) {}

  @Post()
  async create(@Body() body: CreateBookDto): Promise<BookDto> {
    const { title, description } = body;
    const book = await this.createBookUseCase.execute({ title, description });
    return BookMapper.toDto(book);
  }

  @Get()
  async findAll(): Promise<GetBooksDto> {
    const result = await this.getBookUseCase.execute();
    return {
      books: result.map((e) => BookMapper.toDto(e)),
    };
  }
}
