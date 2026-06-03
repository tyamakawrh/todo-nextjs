'use client';

import { useTodos } from '@/contexts/TodoContext';
import type { FilterType } from '@/types/todo';

export function TodoFilter() {
  const { filter, setFilter, counts } = useTodos();

  const filters: { label: string; value: FilterType }[] = [
    { label: `すべて (${counts.all})`, value: 'all' },
    { label: `未完了 (${counts.active})`, value: 'active' },
    { label: `完了 (${counts.completed})`, value: 'completed' },
  ];

  return (
    <div className="flex gap-3 mb-6 border-b border-gray-100 pb-6">
      {filters.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => setFilter(value)}
          className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
            filter === value
              ? 'bg-gray-800 text-white'
              : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
