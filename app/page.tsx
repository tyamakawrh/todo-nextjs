'use client';

import { TodoInput } from '@/components/TodoInput';
import { TodoFilter } from '@/components/TodoFilter';
import { TodoList } from '@/components/TodoList';
import { useTodos } from '@/contexts/TodoContext';

export default function Home() {
  const { counts } = useTodos();

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            TODO
          </h1>
          <p className="text-gray-500 text-sm">
            シンプルなタスク管理 - Next.js App Router + useContext
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6 border border-gray-100">
          <TodoInput />
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <TodoFilter />
          <TodoList />
        </div>

        {counts.all > 0 && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              残り {counts.active} 件
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
