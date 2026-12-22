import { ValidationError } from '../domain/errors.ts';
import type { TodoChanges } from '../domain/todo.ts';

/** Checks the shape of request bodies. Business rules live in the domain. */
export function parseCreateBody(body: unknown): { title: string } {
  const { title } = asObject(body);
  if (typeof title !== 'string') {
    throw new ValidationError('"title" must be a string.');
  }
  return { title };
}

export function parseUpdateBody(body: unknown): TodoChanges {
  const { title, completed } = asObject(body);
  if (title === undefined && completed === undefined) {
    throw new ValidationError('Provide "title" or "completed".');
  }
  if (title !== undefined && typeof title !== 'string') {
    throw new ValidationError('"title" must be a string.');
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    throw new ValidationError('"completed" must be a boolean.');
  }
  return { title, completed };
}

function asObject(body: unknown): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new ValidationError('Request body must be a JSON object.');
  }
  return body as Record<string, unknown>;
}
