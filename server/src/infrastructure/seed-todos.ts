import type { Todo } from '../domain/todo.ts';

export const seedTodos: readonly Todo[] = [
  { id: 'seed-1', title: 'Read the project README', completed: true, createdAt: '2026-01-05T09:00:00.000Z' },
  { id: 'seed-2', title: 'Start the app with start.ps1', completed: true, createdAt: '2026-01-05T09:05:00.000Z' },
  { id: 'seed-3', title: 'Add a new todo', completed: false, createdAt: '2026-01-05T09:10:00.000Z' },
  { id: 'seed-4', title: 'Rename this todo', completed: false, createdAt: '2026-01-05T09:15:00.000Z' },
  { id: 'seed-5', title: 'Try the active and completed filters', completed: false, createdAt: '2026-01-05T09:20:00.000Z' },
];
