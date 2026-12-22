import type { Express } from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { TodoService } from '../src/application/todo-service.ts';
import { InMemoryTodoRepository } from '../src/infrastructure/in-memory-todo-repository.ts';
import { seedTodos } from '../src/infrastructure/seed-todos.ts';
import { createApp } from '../src/presentation/app.ts';

describe('/api/todos', () => {
  let app: Express;

  beforeEach(() => {
    app = createApp(new TodoService(new InMemoryTodoRepository(seedTodos)));
  });

  it('GET returns the seeded todos', async () => {
    const response = await request(app).get('/api/todos');
    expect(response.status).toBe(200);
    expect(response.body).toEqual(seedTodos);
  });

  it('POST creates a todo', async () => {
    const response = await request(app).post('/api/todos').send({ title: ' New ' });
    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ title: 'New', completed: false });
    const list = await request(app).get('/api/todos');
    expect(list.body).toContainEqual(response.body);
  });

  it.each([{}, { title: '' }, { title: 5 }, { title: 'a'.repeat(201) }, []])(
    'POST rejects %j',
    async (body) => {
      const response = await request(app).post('/api/todos').send(body);
      expect(response.status).toBe(400);
      expect(response.body.error).toEqual(expect.any(String));
    },
  );

  it('POST rejects a missing body and malformed JSON', async () => {
    expect((await request(app).post('/api/todos')).status).toBe(400);
    const malformed = await request(app)
      .post('/api/todos')
      .set('Content-Type', 'application/json')
      .send('{');
    expect(malformed.status).toBe(400);
  });

  it('PATCH updates a todo', async () => {
    const response = await request(app)
      .patch('/api/todos/seed-3')
      .send({ title: 'Renamed', completed: true });
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ id: 'seed-3', title: 'Renamed', completed: true });
  });

  it.each([{}, { title: ' ' }, { completed: 'yes' }])('PATCH rejects %j', async (body) => {
    const response = await request(app).patch('/api/todos/seed-3').send(body);
    expect(response.status).toBe(400);
  });

  it('DELETE removes a todo', async () => {
    expect((await request(app).delete('/api/todos/seed-3')).status).toBe(204);
    expect((await request(app).delete('/api/todos/seed-3')).status).toBe(404);
  });

  it('returns 404 for unknown ids and routes', async () => {
    const patch = await request(app).patch('/api/todos/nope').send({ completed: true });
    expect(patch.status).toBe(404);
    expect((await request(app).get('/api/nope')).status).toBe(404);
  });
});
