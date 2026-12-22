import type { Todo, TodoChanges } from '../domain/todo.ts';

/** Access to the todos kept by the server. Methods reject with a readable Error. */
export interface TodoGateway {
  list(): Promise<Todo[]>;
  add(title: string): Promise<Todo>;
  update(id: string, changes: TodoChanges): Promise<Todo>;
  remove(id: string): Promise<void>;
}
