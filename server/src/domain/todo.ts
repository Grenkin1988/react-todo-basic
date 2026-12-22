import { ValidationError } from './errors.ts';

export const TITLE_MAX_LENGTH = 200;

export interface Todo {
  readonly id: string;
  readonly title: string;
  readonly completed: boolean;
  /** ISO 8601 timestamp */
  readonly createdAt: string;
}

export interface TodoChanges {
  readonly title?: string;
  readonly completed?: boolean;
}

export function createTodo(id: string, title: string, createdAt: Date): Todo {
  return {
    id,
    title: normalizeTitle(title),
    completed: false,
    createdAt: createdAt.toISOString(),
  };
}

export function updateTodo(todo: Todo, changes: TodoChanges): Todo {
  return {
    ...todo,
    title: changes.title === undefined ? todo.title : normalizeTitle(changes.title),
    completed: changes.completed ?? todo.completed,
  };
}

function normalizeTitle(title: string): string {
  const trimmed = title.trim();
  if (trimmed.length === 0) {
    throw new ValidationError('Title is required.');
  }
  if (trimmed.length > TITLE_MAX_LENGTH) {
    throw new ValidationError(`Title must be at most ${TITLE_MAX_LENGTH} characters.`);
  }
  return trimmed;
}
