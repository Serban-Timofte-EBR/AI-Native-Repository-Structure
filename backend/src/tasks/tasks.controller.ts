import {
  type CreateTask,
  createTaskSchema,
  type Task,
  type UpdateTask,
  updateTaskSchema,
} from '@app/shared/tasks';
import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { TasksService } from './tasks.service.js';

@Controller('api/tasks')
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  findAll(): Task[] {
    return this.tasks.findAll();
  }

  @Post()
  create(@Body({ schema: createTaskSchema }) input: CreateTask): Task {
    return this.tasks.create(input);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body({ schema: updateTaskSchema }) input: UpdateTask): Task {
    return this.tasks.update(id, input);
  }
}
