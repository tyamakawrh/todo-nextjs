'use client';

import { useState, FormEvent } from 'react';
import { useTodos } from '@/contexts/TodoContext';

export function TodoInput() {
  const { addTodo } = useTodos();
  const [text, setText] = useState('');
  const [startDate, setStartDate] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      const startTimestamp = startDate ? new Date(startDate).getTime() : undefined;
      const dueTimestamp = dueDate ? new Date(dueDate).getTime() : undefined;
      addTodo(text.trim(), startTimestamp, dueTimestamp);
      setText('');
      setStartDate('');
      setDueDate('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="新しいタスクを入力..."
          className="w-full px-6 py-5 text-lg rounded-xl border-2 border-gray-200 focus:outline-none focus:border-gray-400 transition-all bg-white placeholder:text-gray-400 text-gray-800"
        />
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
              開始日時
            </label>
            <input
              id="startDate"
              type="datetime-local"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-gray-400 transition-all bg-white text-gray-800"
            />
          </div>
          <div>
            <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-2">
              期限
            </label>
            <input
              id="dueDate"
              type="datetime-local"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-gray-400 transition-all bg-white text-gray-800"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full px-6 py-5 text-lg bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-all font-semibold active:scale-[0.98]"
        >
          追加
        </button>
      </div>
    </form>
  );
}
