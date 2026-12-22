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

export function isValidTitle(title: string): boolean {
  const { length } = title.trim();
  return length > 0 && length <= TITLE_MAX_LENGTH;
}
