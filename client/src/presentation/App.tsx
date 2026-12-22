import { useState } from 'react';
import type { TodoGateway } from '../application/todo-gateway.ts';
import { useTodos } from '../application/use-todos.ts';
import { filterTodos } from '../domain/todo-filter.ts';
import type { TodoFilter } from '../domain/todo-filter.ts';
import { AddTodoForm } from './AddTodoForm.tsx';
import { FilterBar } from './FilterBar.tsx';
import { TodoItem } from './TodoItem.tsx';
import './app.css';

export function App({ gateway }: { gateway: TodoGateway }) {
  const { todos, status, error, reload, add, update, remove } = useTodos(gateway);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const visibleTodos = filterTodos(todos, filter);
  const activeCount = filterTodos(todos, 'active').length;

  return (
    <main className="app">
      <h1>To-do list</h1>

      {error && (
        <div className="error" role="alert">
          <span>{error}</span>
          {status === 'failed' && (
            <button type="button" onClick={reload}>
              Try again
            </button>
          )}
        </div>
      )}

      {status === 'loading' && <p className="hint">Loading…</p>}

      {status === 'ready' && (
        <>
          <AddTodoForm onAdd={add} />
          <div className="toolbar">
            <FilterBar selected={filter} onSelect={setFilter} />
            <span className="hint">{activeCount} left to do</span>
          </div>
          {visibleTodos.length === 0 ? (
            <p className="hint">Nothing to show here.</p>
          ) : (
            <ul className="todos">
              {visibleTodos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} onUpdate={update} onRemove={remove} />
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
