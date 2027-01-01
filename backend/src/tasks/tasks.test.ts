import { taskSchema } from '@app/shared/tasks';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { AppModule } from '../app.module.js';

let app: INestApplication<App>;

beforeEach(async () => {
  const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
  app = module.createNestApplication();
  await app.init();
});

afterEach(() => app.close());

test('creates, completes and lists a task', async () => {
  const created = await request(app.getHttpServer())
    .post('/api/tasks')
    .send({ title: '  Write docs  ' })
    .expect(201);
  const task = taskSchema.parse(created.body);
  expect(task).toMatchObject({ title: 'Write docs', done: false });

  await request(app.getHttpServer())
    .patch(`/api/tasks/${task.id}`)
    .send({ done: true })
    .expect(200);

  await request(app.getHttpServer())
    .get('/api/tasks')
    .expect(200, [{ ...task, done: true }]);
});

test('rejects a blank title', async () => {
  await request(app.getHttpServer()).post('/api/tasks').send({ title: ' ' }).expect(400);
});

test('returns 404 when updating an unknown task', async () => {
  await request(app.getHttpServer()).patch('/api/tasks/missing').send({ done: true }).expect(404);
});
