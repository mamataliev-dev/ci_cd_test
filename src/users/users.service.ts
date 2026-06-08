import { Injectable } from '@nestjs/common';

interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

  findAll(): User[] {
    return this.users;
  }

  create(data: { name: string; email: string }): User {
    const user: User = { id: this.nextId++, ...data };
    this.users.push(user);
    return user;
  }
}
