import { Injectable } from '@nestjs/common';
import { Author } from '../../entities/author.entity';
import { AuthorRepository } from '../../repositories/author.repository';
import { IUseCase } from '../usecase';

@Injectable()
export class UpdateAuthorUseCase implements IUseCase<void> {
  constructor(private readonly authorRepository: AuthorRepository) {}

  async execute(id: string, author: Author): Promise<void> {
    await this.authorRepository.update(id, author);
  }
}
