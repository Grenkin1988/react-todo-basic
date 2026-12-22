import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { TITLE_MAX_LENGTH, isValidTitle } from '../domain/todo.ts';

interface EditTodoFormProps {
  initialTitle: string;
  onSave(title: string): Promise<boolean>;
  onClose(): void;
}

export function EditTodoForm({ initialTitle, onSave, onClose }: EditTodoFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setSaving(true);
    const saved = await onSave(title);
    setSaving(false);
    if (saved) {
      onClose();
    }
  }

  return (
    <form
      className="row"
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
      }}
    >
      <input
        aria-label="Todo title"
        autoFocus
        value={title}
        maxLength={TITLE_MAX_LENGTH}
        readOnly={saving}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button type="submit" className="primary" disabled={saving || !isValidTitle(title)}>
        Save
      </button>
      <button type="button" onClick={onClose}>
        Cancel
      </button>
    </form>
  );
}
