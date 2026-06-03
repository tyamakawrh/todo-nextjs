export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  startDate?: number;
  dueDate?: number;
};

export type FilterType = 'all' | 'active' | 'completed';
