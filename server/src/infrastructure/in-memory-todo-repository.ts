import type { TodoRepository } from '../application/todo-repository.ts';
import type { Todo } from '../domain/todo.ts';

export class InMemoryTodoRepository implements TodoRepository {
  readonly #todos: Map<string, Todo>;

  constructor(initialTodos: readonly Todo[] = []) {
    this.#todos = new Map(initialTodos.map((todo) => [todo.id, todo]));
  }

  async findAll(): Promise<Todo[]> {
    return [...this.#todos.values()];
  }

  async findById(id: string): Promise<Todo | undefined> {
    return this.#todos.get(id);
  }

  async save(todo: Todo): Promise<void> {
    this.#todos.set(todo.id, todo);
  }

  async delete(id: string): Promise<boolean> {
    return this.#todos.delete(id);
  }
}
