import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { TITLE_MAX_LENGTH, isValidTitle } from '../domain/todo.ts';

interface AddTodoFormProps {
  onAdd(title: string): Promise<boolean>;
}

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setSaving(true);
    const added = await onAdd(title);
    setSaving(false);
    if (added) {
      setTitle('');
    }
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input
        aria-label="New todo"
        placeholder="What needs doing?"
        value={title}
        maxLength={TITLE_MAX_LENGTH}
        readOnly={saving}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button type="submit" className="primary" disabled={saving || !isValidTitle(title)}>
        Add
      </button>
    </form>
  );
}
