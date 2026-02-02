import { memo } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem = memo(function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-gray-50/80 dark:hover:bg-white/[0.04]"
    >
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 focus-ring ${
          todo.completed
            ? 'border-accent bg-accent'
            : 'border-gray-300 dark:border-gray-500'
        }`}
        aria-label={todo.completed ? '未完了に戻す' : '完了にする'}
        aria-checked={todo.completed}
      >
        {todo.completed && <Check size={12} className="text-white" strokeWidth={3} />}
      </button>
      <span
        className={`min-w-0 flex-1 text-body ${
          todo.completed
            ? 'text-gray-400 line-through dark:text-gray-500'
            : 'text-gray-900 dark:text-gray-100'
        }`}
      >
        {todo.text}
      </span>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 opacity-0 transition-all hover:bg-red-500/10 hover:text-red-500 focus:opacity-100 focus-ring group-hover:opacity-100 dark:text-gray-500 dark:hover:text-red-400"
        aria-label="削除"
      >
        <Trash2 size={18} strokeWidth={2} />
      </button>
    </motion.li>
  );
});
