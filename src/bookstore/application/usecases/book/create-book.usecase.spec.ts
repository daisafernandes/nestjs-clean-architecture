import { Test, TestingModule } from '@nestjs/testing';

import { PrismaService } from '../../../infra/database/prisma/prisma.service';
import { BookPrismaRepository } from '../../../infra/database/prisma/repositories/book-prisma.repository';
import { mockBook, prismaMock } from '../../../shared/mocks/book.mock';
import { BookRepository } from '../../repositories/book.repository';
import { CreateBookUseCase } from './create-book.usecase';

describe('CreateBookUseCase', () => {
  let createBookUseCase: CreateBookUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateBookUseCase,
        {
          provide: BookRepository,
          useClass: BookPrismaRepository,
        },
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    createBookUseCase = module.get<CreateBookUseCase>(CreateBookUseCase);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(createBookUseCase).toBeDefined();
  });

  test('should create a new book', async function () {
    const book = await createBookUseCase.execute(mockBook);
    expect(book).toBeDefined();
  });
});
