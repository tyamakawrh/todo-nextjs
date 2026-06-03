import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoProvider, useTodos } from './TodoContext';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Test component
function TestComponent() {
  const { todos, addTodo, toggleTodo, deleteTodo, filteredTodos, counts } = useTodos();

  return (
    <div>
      <div data-testid="count-all">{counts.all}</div>
      <div data-testid="count-active">{counts.active}</div>
      <div data-testid="count-completed">{counts.completed}</div>
      <button onClick={() => addTodo('Test Task')}>Add Task</button>
      <button onClick={() => addTodo('Task with dates', Date.now(), Date.now() + 86400000)}>
        Add Task with Dates
      </button>
      {filteredTodos.map((todo) => (
        <div key={todo.id} data-testid={`todo-${todo.id}`}>
          <span>{todo.text}</span>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
          />
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

describe('TodoContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('provides initial empty todos', async () => {
    render(
      <TodoProvider>
        <TestComponent />
      </TodoProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('count-all')).toHaveTextContent('0');
    });
  });

  it('adds a new todo', async () => {
    const user = userEvent.setup();
    render(
      <TodoProvider>
        <TestComponent />
      </TodoProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('count-all')).toHaveTextContent('0');
    });

    const addButton = screen.getByText('Add Task');
    await user.click(addButton);

    await waitFor(() => {
      expect(screen.getByTestId('count-all')).toHaveTextContent('1');
      expect(screen.getByText('Test Task')).toBeInTheDocument();
    });
  });

  it('toggles todo completion', async () => {
    const user = userEvent.setup();
    render(
      <TodoProvider>
        <TestComponent />
      </TodoProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('count-all')).toHaveTextContent('0');
    });

    await user.click(screen.getByText('Add Task'));

    await waitFor(() => {
      expect(screen.getByTestId('count-active')).toHaveTextContent('1');
    });

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);

    await waitFor(() => {
      expect(checkbox).toBeChecked();
      expect(screen.getByTestId('count-completed')).toHaveTextContent('1');
    });
  });

  it('deletes a todo', async () => {
    const user = userEvent.setup();
    render(
      <TodoProvider>
        <TestComponent />
      </TodoProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('count-all')).toHaveTextContent('0');
    });

    await user.click(screen.getByText('Add Task'));

    await waitFor(() => {
      expect(screen.getByText('Test Task')).toBeInTheDocument();
    });

    await user.click(screen.getByText('Delete'));

    await waitFor(() => {
      expect(screen.queryByText('Test Task')).not.toBeInTheDocument();
      expect(screen.getByTestId('count-all')).toHaveTextContent('0');
    });
  });

  it('adds todo with dates', async () => {
    const user = userEvent.setup();
    render(
      <TodoProvider>
        <TestComponent />
      </TodoProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('count-all')).toHaveTextContent('0');
    });

    await user.click(screen.getByText('Add Task with Dates'));

    await waitFor(() => {
      expect(screen.getByText('Task with dates')).toBeInTheDocument();
    });
  });

  it('persists todos in localStorage', async () => {
    const user = userEvent.setup();
    render(
      <TodoProvider>
        <TestComponent />
      </TodoProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('count-all')).toHaveTextContent('0');
    });

    await user.click(screen.getByText('Add Task'));

    await waitFor(() => {
      const stored = localStorage.getItem('todos-nextjs');
      expect(stored).toBeTruthy();
      const todos = JSON.parse(stored!);
      expect(todos).toHaveLength(1);
      expect(todos[0].text).toBe('Test Task');
    });
  });
});
