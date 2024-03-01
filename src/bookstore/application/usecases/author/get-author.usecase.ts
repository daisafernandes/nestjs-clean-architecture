import { Injectable } from '@nestjs/common';
import { Author } from '../../entities/author.entity';
import { AuthorRepository } from '../../repositories/author.repository';
import { IUseCase } from '../usecase';

@Injectable()
export class GetAuthorUseCase implements IUseCase<Author[]> {
  constructor(private readonly authorRepository: AuthorRepository) {}

  async execute(): Promise<Author[]> {
    return this.authorRepository.getAll();
  }
}
