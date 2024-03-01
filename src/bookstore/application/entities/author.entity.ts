import { randomUUID } from 'crypto';

export class Author {
  id?: string;
  name: string;
  type: string;

  constructor(name: string, type: string, id?: string) {
    this.id = !id ? randomUUID() : id;
    this.type = type;
    this.name = name;
  }
}
