import { Injectable } from '@nestjs/common';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

  create(userData: Partial<User>) {
    const user = this.usersRepo.create(userData);
    return this.usersRepo.save(user);
  }

  findAll() {
    return this.usersRepo.find({ relations: ['tasks'] });
  }

  findOne(id: number) {
    return this.usersRepo.findOne({ where: { id }, relations: ['tasks'] });
  }

  async update(id: number, updateData: Partial<User>) {
    await this.usersRepo.update(id, updateData);
    return this.findOne(id);
  }

  remove(id: number) {
    return this.usersRepo.delete(id);
  }

  // Compatibility wrappers expected by controller
  getUser(username: string) {
    return this.usersRepo.findOne({
      where: { username },
      relations: ['tasks'],
    });
  }

  createUser(userData: Partial<User>) {
    return this.create(userData);
  }

  async updateUser(updateData: {
    username: string;
    email?: string;
    password?: string;
  }) {
    const user = await this.usersRepo.findOne({
      where: { username: updateData.username },
    });
    if (!user) return null;
    const payload: Partial<User> = {};
    if (updateData.email !== undefined) payload.email = updateData.email;
    if (updateData.password !== undefined)
      payload.password = updateData.password;
    await this.usersRepo.update(user.id, payload);
    return this.findOne(user.id);
  }

  async deleteUser(username: string) {
    const user = await this.usersRepo.findOne({ where: { username } });
    if (!user) return null;
    return this.remove(user.id);
  }
}
