import { useEffect, useState } from 'react';
import type { Todo, TodoChanges } from '../domain/todo.ts';
import type { TodoGateway } from './todo-gateway.ts';

export type LoadStatus = 'loading' | 'ready' | 'failed';

export interface UseTodos {
  readonly todos: readonly Todo[];
  readonly status: LoadStatus;
  readonly error: string | null;
  reload(): void;
  /** The actions resolve to false, and set `error`, when they fail. */
  add(title: string): Promise<boolean>;
  update(id: string, changes: TodoChanges): Promise<boolean>;
  remove(id: string): Promise<boolean>;
}

export function useTodos(gateway: TodoGateway): UseTodos {
  const [todos, setTodos] = useState<readonly Todo[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    gateway.list().then(
      (loaded) => {
        if (ignore) return;
        setTodos(loaded);
        setStatus('ready');
      },
      (cause: unknown) => {
        if (ignore) return;
        setError(toMessage(cause));
        setStatus('failed');
      },
    );
    return () => {
      ignore = true;
    };
  }, [gateway, loadAttempt]);

  function reload() {
    setError(null);
    setStatus('loading');
    setLoadAttempt((attempt) => attempt + 1);
  }

  async function run(action: () => Promise<void>): Promise<boolean> {
    setError(null);
    try {
      await action();
      return true;
    } catch (cause) {
      setError(toMessage(cause));
      return false;
    }
  }

  return {
    todos,
    status,
    error,
    reload,
    add: (title) =>
      run(async () => {
        const added = await gateway.add(title);
        setTodos((current) => [...current, added]);
      }),
    update: (id, changes) =>
      run(async () => {
        const updated = await gateway.update(id, changes);
        setTodos((current) => current.map((todo) => (todo.id === id ? updated : todo)));
      }),
    remove: (id) =>
      run(async () => {
        await gateway.remove(id);
        setTodos((current) => current.filter((todo) => todo.id !== id));
      }),
  };
}

function toMessage(cause: unknown): string {
  return cause instanceof Error ? cause.message : 'Something went wrong.';
}
