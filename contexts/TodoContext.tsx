'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Todo, FilterType } from '@/types/todo';

type TodoContextType = {
  todos: Todo[];
  filter: FilterType;
  addTodo: (text: string, startDate?: number, dueDate?: number) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  setFilter: (filter: FilterType) => void;
  filteredTodos: Todo[];
  counts: {
    all: number;
    active: number;
    completed: number;
  };
};

const TodoContext = createContext<TodoContextType | undefined>(undefined);

const STORAGE_KEY = 'todos-nextjs';

function loadTodos(): Todo[] {
  if (typeof window === 'undefined') return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load todos:', error);
    return [];
  }
}

function saveTodos(todos: Todo[]): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos:', error);
  }
}

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [mounted, setMounted] = useState(false);

  // Load todos on mount
  useEffect(() => {
    setTodos(loadTodos());
    setMounted(true);
  }, []);

  // Save todos whenever they change
  useEffect(() => {
    if (mounted) {
      saveTodos(todos);
    }
  }, [todos, mounted]);

  const addTodo = (text: string, startDate?: number, dueDate?: number) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
      startDate,
      dueDate,
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  const counts = {
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        filter,
        addTodo,
        toggleTodo,
        deleteTodo,
        setFilter,
        filteredTodos,
        counts,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within TodoProvider');
  }
  return context;
}
