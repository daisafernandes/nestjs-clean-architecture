/* instanbul ignore file */

import { Module } from '@nestjs/common';
import { GetAuthorUseCase } from './application/usecases/author/get-author.usecase';
import { UpdateAuthorUseCase } from './application/usecases/author/update-author.usecase';
import { CreateBookUseCase } from './application/usecases/book/create-book.usecase';
import { GetBookUseCase } from './application/usecases/book/get-book.usecase';
import { BookController } from './infra/controllers/book.controller';
import { DatabaseModule } from './infra/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [BookController],
  providers: [
    CreateBookUseCase,
    GetBookUseCase,
    GetAuthorUseCase,
    UpdateAuthorUseCase,
  ],
})
export class BookstoreModule {}
