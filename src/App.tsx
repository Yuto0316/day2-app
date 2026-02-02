import { useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { FilterTabs } from './components/FilterTabs';
import { ThemeToggle } from './components/ThemeToggle';
import { useLocalStorageTodos } from './hooks/useLocalStorage';
import type { FilterType } from './types/todo';

function generateId() {
  return crypto.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function App() {
  const [todos, setTodos] = useLocalStorageTodos([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const completedCount = useMemo(() => todos.filter((t) => t.completed).length, [todos]);
  const activeCount = todos.length - completedCount;

  const handleAdd = useCallback((text: string) => {
    setTodos((prev) => [...prev, { id: generateId(), text, completed: false }]);
  }, [setTodos]);

  const handleToggle = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, [setTodos]);

  const handleDelete = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, [setTodos]);

  const handleClearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }, [setTodos]);

  return (
    <div className="min-h-screen bg-surface dark:bg-surface-dark">
      <div className="mx-auto max-w-[42rem] px-5 py-12 sm:px-8 sm:py-16">
        <motion.header
          className="mb-10 flex items-center justify-between sm:mb-12"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div>
            <h1 className="text-title font-semibold tracking-tight text-gray-900 dark:text-white">
              Tasks
            </h1>
            <p className="mt-1 text-subhead text-gray-500 dark:text-gray-400">
              {activeCount > 0 ? `${activeCount} 件の未完了` : todos.length === 0 ? 'タスクを追加して始める' : 'すべて完了'}
            </p>
          </div>
          <ThemeToggle />
        </motion.header>

        <motion.section
          className="overflow-hidden rounded-2xl bg-surface-elevated shadow-apple dark:bg-surface-dark-elevated dark:shadow-apple-dark"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="border-b border-gray-100 px-5 py-4 dark:border-white/10 sm:px-6">
            <TodoInput onAdd={handleAdd} />
          </div>
          <div className="border-b border-gray-100 px-5 py-3 dark:border-white/10 sm:px-6">
            <FilterTabs value={filter} onChange={setFilter} />
          </div>
          <div className="px-2 py-1 sm:px-4">
            <TodoList
              todos={filteredTodos}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          </div>
          {completedCount > 0 && (
            <motion.div
              className="border-t border-gray-100 px-5 py-3 dark:border-white/10 sm:px-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <button
                type="button"
                onClick={handleClearCompleted}
                className="text-callout font-medium text-accent transition hover:opacity-80 focus-ring rounded-lg px-2 py-1.5 -ml-1.5"
              >
                完了済みをすべて削除
              </button>
            </motion.div>
          )}
        </motion.section>
      </div>
    </div>
  );
}

export default App;
