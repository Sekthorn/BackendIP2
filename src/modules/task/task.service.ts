import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
  private tasks = [
    {
      id: 1,
      name: 'Clean house',
      description: 'cleaning house in detail .....',
      createdAt: '2024-07-15T07:50:00.000Z',
      completedAt: null,
      userId: 1,
    },
    {
      id: 2,
      name: 'Do homework',
      description: 'Instruction on doing homework ....',
      createdAt: '2024-07-05T08:00:00.000Z',
      completedAt: '2024-07-05T08:10:00.000Z',
      userId: 1,
    },
  ];

  getAllTasks() {
    return this.tasks;
  }

  getTask(id: string) {
    console.log(id);
    return {
      name: 'Task 1',
      description: 'Description of Task 1',
      createdAt: new Date().toISOString(),
      completedAt: null,
      userId: 1,
    };
  }
  createTask(body: any) {
    console.log(body);
    return {
      name: 'Task 1',
      description: 'Description of Task 1',
      createdAt: new Date().toISOString(),
      completedAt: null,
      userId: 1,
    };
  }
  updateTask(id: string, body: any) {
    console.log(body);
    return {
      name: 'Task 1',
      description: 'Description of Task 1',
      createdAt: new Date().toISOString(),
      completedAt: null,
      userId: 1,
    };
  }
  deleteTask(id: string) {
    console.log(id);
    return { message: 'success' };
  }
}
