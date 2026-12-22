import { beforeEach, describe, expect, it } from 'vitest';
import { TodoService } from '../src/application/todo-service.ts';
import { TodoNotFoundError, ValidationError } from '../src/domain/errors.ts';
import { InMemoryTodoRepository } from '../src/infrastructure/in-memory-todo-repository.ts';

describe('TodoService', () => {
  let service: TodoService;

  beforeEach(() => {
    service = new TodoService(new InMemoryTodoRepository());
  });

  it('lists added todos in the order they were added', async () => {
    const first = await service.add('First');
    const second = await service.add('Second');
    expect(first.id).not.toBe(second.id);
    expect(await service.list()).toEqual([first, second]);
  });

  it('does not store an invalid todo', async () => {
    await expect(service.add(' ')).rejects.toThrow(ValidationError);
    expect(await service.list()).toEqual([]);
  });

  it('stores updates without changing the order', async () => {
    const first = await service.add('First');
    const second = await service.add('Second');
    const updated = await service.update(first.id, { title: 'Changed', completed: true });
    expect(updated).toEqual({ ...first, title: 'Changed', completed: true });
    expect(await service.list()).toEqual([updated, second]);
  });

  it('removes a todo', async () => {
    const todo = await service.add('First');
    await service.remove(todo.id);
    expect(await service.list()).toEqual([]);
  });

  it('reports unknown ids', async () => {
    await expect(service.update('nope', { completed: true })).rejects.toThrow(TodoNotFoundError);
    await expect(service.remove('nope')).rejects.toThrow(TodoNotFoundError);
  });
});
