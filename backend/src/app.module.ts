import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { TasksModule } from './tasks/tasks.module.js';

@Module({
  imports: [TasksModule],
  providers: [{ provide: APP_PIPE, useFactory: () => new StandardSchemaValidationPipe() }],
})
export class AppModule {}
