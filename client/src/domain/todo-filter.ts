import type { Todo } from './todo.ts';

export const TODO_FILTERS = ['all', 'active', 'completed'] as const;

export type TodoFilter = (typeof TODO_FILTERS)[number];

export function filterTodos(todos: readonly Todo[], filter: TodoFilter): readonly Todo[] {
  switch (filter) {
    case 'all':
      return todos;
    case 'active':
      return todos.filter((todo) => !todo.completed);
    case 'completed':
      return todos.filter((todo) => todo.completed);
  }
}
