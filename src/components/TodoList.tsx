import { AnimatePresence } from 'framer-motion';
import { TodoItem } from './TodoItem';
import type { Todo } from '../types/todo';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-callout text-gray-400 dark:text-gray-500">
          タスクがありません
        </p>
        <p className="mt-1 text-subhead text-gray-400 dark:text-gray-600">
          上で追加するか、フィルタを変えてみてください
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-100 dark:divide-white/[0.06]">
      <AnimatePresence mode="popLayout">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}
