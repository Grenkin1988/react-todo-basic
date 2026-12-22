import type { Todo } from '../domain/todo.ts';

export interface TodoRepository {
  findAll(): Promise<Todo[]>;
  findById(id: string): Promise<Todo | undefined>;
  /** Inserts the todo, or replaces the one with the same id. */
  save(todo: Todo): Promise<void>;
  /** Returns false when there was nothing to delete. */
  delete(id: string): Promise<boolean>;
}
