import { TODO_FILTERS } from '../domain/todo-filter.ts';
import type { TodoFilter } from '../domain/todo-filter.ts';

const LABELS: Record<TodoFilter, string> = {
  all: 'All',
  active: 'Active',
  completed: 'Completed',
};

interface FilterBarProps {
  selected: TodoFilter;
  onSelect(filter: TodoFilter): void;
}

export function FilterBar({ selected, onSelect }: FilterBarProps) {
  return (
    <div className="filters" role="group" aria-label="Filter todos">
      {TODO_FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={filter === selected}
          onClick={() => onSelect(filter)}
        >
          {LABELS[filter]}
        </button>
      ))}
    </div>
  );
}
