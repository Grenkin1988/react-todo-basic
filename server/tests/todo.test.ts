import { describe, expect, it } from 'vitest';
import { ValidationError } from '../src/domain/errors.ts';
import { TITLE_MAX_LENGTH, createTodo, updateTodo } from '../src/domain/todo.ts';

const createdAt = new Date('2026-01-01T00:00:00.000Z');

describe('createTodo', () => {
  it('creates an active todo with a trimmed title', () => {
    expect(createTodo('1', '  Buy milk ', createdAt)).toEqual({
      id: '1',
      title: 'Buy milk',
      completed: false,
      createdAt: '2026-01-01T00:00:00.000Z',
    });
  });

  it('rejects a blank title', () => {
    expect(() => createTodo('1', '   ', createdAt)).toThrow(ValidationError);
  });

  it('accepts a title at the limit and rejects one above it', () => {
    const longest = 'a'.repeat(TITLE_MAX_LENGTH);
    expect(createTodo('1', longest, createdAt).title).toBe(longest);
    expect(() => createTodo('1', `${longest}a`, createdAt)).toThrow(ValidationError);
  });
});

describe('updateTodo', () => {
  const todo = createTodo('1', 'Buy milk', createdAt);

  it('changes only the given fields and leaves the original alone', () => {
    expect(updateTodo(todo, { completed: true })).toEqual({ ...todo, completed: true });
    expect(updateTodo(todo, { title: ' Buy bread ' })).toEqual({ ...todo, title: 'Buy bread' });
    expect(todo.completed).toBe(false);
  });

  it('can reopen a completed todo', () => {
    const completed = updateTodo(todo, { completed: true });
    expect(updateTodo(completed, { completed: false }).completed).toBe(false);
  });

  it('rejects a blank title', () => {
    expect(() => updateTodo(todo, { title: '' })).toThrow(ValidationError);
  });
});
