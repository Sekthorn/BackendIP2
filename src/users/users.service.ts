import { Injectable } from '@nestjs/common';
import { User } from './user.entity';
import { CreateUserInput } from './dto/create-user.input';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      name: 'John',
      email: 'john@gmail.com',
    },
  ];

  findAll(): User[] {
    return this.users;
  }

  create(createUserInput: CreateUserInput): User {
    const user: User = {
      id: this.users.length + 1,
      ...createUserInput,
    };

    this.users.push(user);

    return user;
  }
}
