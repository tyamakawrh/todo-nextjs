'use client';

import { useTodos } from '@/contexts/TodoContext';
import { TodoItem } from './TodoItem';

export function TodoList() {
  const { filteredTodos } = useTodos();

  if (filteredTodos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">タスクがありません</p>
      </div>
    );
  }

  return (
    <div>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
