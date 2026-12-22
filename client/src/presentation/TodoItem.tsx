import { useState } from 'react';
import type { Todo, TodoChanges } from '../domain/todo.ts';
import { EditTodoForm } from './EditTodoForm.tsx';

interface TodoItemProps {
  todo: Todo;
  onUpdate(id: string, changes: TodoChanges): Promise<boolean>;
  onRemove(id: string): Promise<boolean>;
}

export function TodoItem({ todo, onUpdate, onRemove }: TodoItemProps) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <li>
        <EditTodoForm
          initialTitle={todo.title}
          onSave={(title) => onUpdate(todo.id, { title })}
          onClose={() => setEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className="row">
      <label className={todo.completed ? 'title completed' : 'title'}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(event) => onUpdate(todo.id, { completed: event.target.checked })}
        />
        <span>{todo.title}</span>
      </label>
      <button type="button" aria-label={`Edit ${todo.title}`} onClick={() => setEditing(true)}>
        Edit
      </button>
      <button type="button" aria-label={`Delete ${todo.title}`} onClick={() => onRemove(todo.id)}>
        Delete
      </button>
    </li>
  );
}
