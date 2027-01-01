import { randomUUID } from 'node:crypto';
import type { CreateTask, Task, UpdateTask } from '@app/shared/tasks';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class TasksService {
  // In-memory on purpose: replace with a repository when the project picks a database.
  private readonly tasks = new Map<string, Task>();

  findAll(): Task[] {
    return [...this.tasks.values()];
  }

  create(input: CreateTask): Task {
    const task = { id: randomUUID(), done: false, ...input };
    this.tasks.set(task.id, task);
    return task;
  }

  update(id: string, input: UpdateTask): Task {
    const task = this.tasks.get(id);
    if (!task) throw new NotFoundException(`Task ${id} not found`);
    const updated = { ...task, ...input };
    this.tasks.set(id, updated);
    return updated;
  }
}
