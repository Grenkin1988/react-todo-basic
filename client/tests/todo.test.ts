import { describe, expect, it } from 'vitest';
import { filterTodos } from '../src/domain/todo-filter.ts';
import { TITLE_MAX_LENGTH, isValidTitle } from '../src/domain/todo.ts';
import type { Todo } from '../src/domain/todo.ts';

const active: Todo = { id: '1', title: 'Active', completed: false, createdAt: '2026-01-01T00:00:00.000Z' };
const completed: Todo = { ...active, id: '2', title: 'Completed', completed: true };

describe('filterTodos', () => {
  it('returns the todos that match the filter', () => {
    const todos = [active, completed];
    expect(filterTodos(todos, 'all')).toEqual([active, completed]);
    expect(filterTodos(todos, 'active')).toEqual([active]);
    expect(filterTodos(todos, 'completed')).toEqual([completed]);
  });
});

describe('isValidTitle', () => {
  it('requires 1 to 200 characters after trimming', () => {
    expect(isValidTitle('  ')).toBe(false);
    expect(isValidTitle(' a ')).toBe(true);
    expect(isValidTitle('a'.repeat(TITLE_MAX_LENGTH))).toBe(true);
    expect(isValidTitle('a'.repeat(TITLE_MAX_LENGTH + 1))).toBe(false);
  });
});
