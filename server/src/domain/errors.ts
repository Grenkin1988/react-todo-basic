export class ValidationError extends Error {
  override name = 'ValidationError';
}

export class TodoNotFoundError extends Error {
  override name = 'TodoNotFoundError';

  constructor(id: string) {
    super(`Todo "${id}" was not found.`);
  }
}
