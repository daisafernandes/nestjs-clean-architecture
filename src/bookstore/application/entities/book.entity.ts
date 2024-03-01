import { randomUUID } from 'crypto';

export class Book {
  id?: string;
  title: string;
  description: string;

  constructor(title: string, description: string, id?: string) {
    this.id = !id ? randomUUID() : id;
    this.title = title;
    this.description = description;
  }
}
