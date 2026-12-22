import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { TodoGateway } from '../src/application/todo-gateway.ts';
import { useTodos } from '../src/application/use-todos.ts';
import type { Todo } from '../src/domain/todo.ts';

const first: Todo = { id: '1', title: 'First', completed: false, createdAt: '2026-01-01T00:00:00.000Z' };
const second: Todo = { ...first, id: '2', title: 'Second' };

function fakeGateway(overrides: Partial<TodoGateway> = {}): TodoGateway {
  return {
    list: async () => [first],
    add: async () => second,
    update: async (_id, changes) => ({ ...first, ...changes }),
    remove: async () => {},
    ...overrides,
  };
}

async function renderLoaded(gateway: TodoGateway) {
  const { result } = renderHook(() => useTodos(gateway));
  await waitFor(() => expect(result.current.status).toBe('ready'));
  return result;
}

describe('useTodos', () => {
  it('loads the todos', async () => {
    const gateway = fakeGateway();
    const { result } = renderHook(() => useTodos(gateway));
    expect(result.current.status).toBe('loading');
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.todos).toEqual([first]);
  });

  it('reports a failed load and recovers on reload', async () => {
    const list = vi.fn<TodoGateway['list']>();
    list.mockRejectedValueOnce(new Error('Offline')).mockResolvedValue([first]);
    const gateway = fakeGateway({ list });
    const { result } = renderHook(() => useTodos(gateway));
    await waitFor(() => expect(result.current.status).toBe('failed'));
    expect(result.current.error).toBe('Offline');

    act(() => result.current.reload());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.error).toBeNull();
    expect(result.current.todos).toEqual([first]);
  });

  it('adds, updates and removes todos', async () => {
    const result = await renderLoaded(fakeGateway());

    await act(() => result.current.add('Second'));
    expect(result.current.todos).toEqual([first, second]);

    await act(() => result.current.update('1', { completed: true }));
    expect(result.current.todos).toEqual([{ ...first, completed: true }, second]);

    await act(() => result.current.remove('1'));
    expect(result.current.todos).toEqual([second]);
  });

  it('keeps the todos and shows the error when an action fails', async () => {
    const result = await renderLoaded(
      fakeGateway({ add: async () => Promise.reject(new Error('Title is required.')) }),
    );
    let succeeded: boolean | undefined;
    await act(async () => {
      succeeded = await result.current.add('');
    });
    expect(succeeded).toBe(false);
    expect(result.current.error).toBe('Title is required.');
    expect(result.current.todos).toEqual([first]);
  });
});
