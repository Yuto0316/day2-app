import { useState, useCallback, FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const trimmed = value.trim();
      if (trimmed) {
        onAdd(trimmed);
        setValue('');
      }
    },
    [value, onAdd]
  );

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="flex items-center gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="新しいタスク"
        className="min-w-0 flex-1 bg-transparent text-body text-gray-900 placeholder-gray-400 outline-none dark:text-gray-100 dark:placeholder-gray-500"
        aria-label="タスクを追加"
      />
      <button
        type="submit"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white transition hover:opacity-90 focus-ring disabled:opacity-50"
        disabled={!value.trim()}
        aria-label="追加"
      >
        <Plus size={20} strokeWidth={2.5} />
      </button>
    </motion.form>
  );
}
