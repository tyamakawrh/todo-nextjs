'use client';

import { useTodos } from '@/contexts/TodoContext';
import type { Todo } from '@/types/todo';

type TodoItemProps = {
  todo: Todo;
};

export function TodoItem({ todo }: TodoItemProps) {
  const { toggleTodo, deleteTodo } = useTodos();

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('ja-JP', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isOverdue = todo.dueDate && !todo.completed && Date.now() > todo.dueDate;

  return (
    <div className="flex items-center gap-4 p-4 bg-white hover:bg-gray-50 transition-all group border-b border-gray-100 last:border-b-0">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="w-5 h-5 rounded border-2 border-gray-300 text-gray-800 focus:ring-2 focus:ring-gray-400 cursor-pointer"
      />
      <div className="flex-1">
        <span
          className={`text-left transition-all ${
            todo.completed
              ? 'line-through text-gray-400'
              : 'text-gray-800'
          }`}
        >
          {todo.text}
        </span>
        {(todo.startDate || todo.dueDate) && (
          <div className="flex gap-4 mt-1 text-xs text-gray-500">
            {todo.startDate && (
              <span>開始: {formatDate(todo.startDate)}</span>
            )}
            {todo.dueDate && (
              <span className={isOverdue ? 'text-red-600 font-semibold' : ''}>
                期限: {formatDate(todo.dueDate)}
              </span>
            )}
          </div>
        )}
      </div>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="px-4 py-2 text-sm text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
      >
        削除
      </button>
    </div>
  );
}
