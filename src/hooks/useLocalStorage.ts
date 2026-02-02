import { useState, useEffect, useCallback } from 'react';
import type { Todo } from '../types/todo';

const STORAGE_KEY_TODOS = 'todolist-todos';

export function useLocalStorageTodos(initial: Todo[]) {
  const [todos, setTodosState] = useState<Todo[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_TODOS);
      if (raw) {
        const parsed = JSON.parse(raw) as Todo[];
        return Array.isArray(parsed) ? parsed : initial;
      }
    } catch {
      // ignore
    }
    return initial;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TODOS, JSON.stringify(todos));
    } catch {
      // ignore
    }
  }, [todos]);

  const setTodos = useCallback((updater: Todo[] | ((prev: Todo[]) => Todo[])) => {
    setTodosState(updater);
  }, []);

  return [todos, setTodos] as const;
}
