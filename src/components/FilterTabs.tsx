import { ListTodo, Circle, CheckCircle } from 'lucide-react';
import type { FilterType } from '../types/todo';

interface FilterTabsProps {
  value: FilterType;
  onChange: (filter: FilterType) => void;
}

const filters: { key: FilterType; label: string; icon: typeof ListTodo }[] = [
  { key: 'all', label: 'すべて', icon: ListTodo },
  { key: 'active', label: '未完了', icon: Circle },
  { key: 'completed', label: '完了', icon: CheckCircle },
];

export function FilterTabs({ value, onChange }: FilterTabsProps) {
  return (
    <div
      className="flex rounded-xl bg-gray-100 p-1 dark:bg-white/10"
      role="tablist"
    >
      {filters.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={value === key}
          onClick={() => onChange(key)}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-callout font-medium transition-all duration-200 focus-ring ${
            value === key
              ? 'bg-surface-elevated text-accent shadow-apple dark:bg-surface-dark-tertiary dark:text-accent'
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
          }`}
        >
          <Icon size={16} strokeWidth={2} />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
