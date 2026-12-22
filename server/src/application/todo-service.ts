import { TodoNotFoundError } from '../domain/errors.ts';
import { createTodo, updateTodo } from '../domain/todo.ts';
import type { Todo, TodoChanges } from '../domain/todo.ts';
import type { TodoRepository } from './todo-repository.ts';

export class TodoService {
  readonly #repository: TodoRepository;

  constructor(repository: TodoRepository) {
    this.#repository = repository;
  }

  list(): Promise<Todo[]> {
    return this.#repository.findAll();
  }

  async add(title: string): Promise<Todo> {
    const todo = createTodo(crypto.randomUUID(), title, new Date());
    await this.#repository.save(todo);
    return todo;
  }

  async update(id: string, changes: TodoChanges): Promise<Todo> {
    const existing = await this.#repository.findById(id);
    if (!existing) {
      throw new TodoNotFoundError(id);
    }
    const updated = updateTodo(existing, changes);
    await this.#repository.save(updated);
    return updated;
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.#repository.delete(id);
    if (!deleted) {
      throw new TodoNotFoundError(id);
    }
  }
}
