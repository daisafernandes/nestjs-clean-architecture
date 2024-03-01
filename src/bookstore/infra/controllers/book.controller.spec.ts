import { Test, TestingModule } from '@nestjs/testing';
import { BookRepository } from '../../application/repositories/book.repository';
import { CreateBookUseCase } from '../../application/usecases/book/create-book.usecase';
import { GetBookUseCase } from '../../application/usecases/book/get-book.usecase';
import { mockBook, mockBookResult } from '../../shared/mocks/book.mock';
import { PrismaService } from '../database/prisma/prisma.service';
import { BookPrismaRepository } from '../database/prisma/repositories/book-prisma.repository';
import { BookController } from './book.controller';

describe('BookController', () => {
  let controller: BookController;
  let createBookUseCase: CreateBookUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookController],
      providers: [
        CreateBookUseCase,
        GetBookUseCase,
        {
          provide: BookRepository,
          useClass: BookPrismaRepository,
        },
        PrismaService,
      ],
    }).compile();

    controller = module.get<BookController>(BookController);
    createBookUseCase = module.get<CreateBookUseCase>(CreateBookUseCase);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a book', async () => {
    jest
      .spyOn(createBookUseCase, 'execute')
      .mockImplementation(async () => mockBookResult);
    const book = await controller.create(mockBook);
    expect(book).toStrictEqual(mockBookResult);
  });
});
