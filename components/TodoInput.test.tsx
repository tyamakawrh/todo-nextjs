import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoInput } from './TodoInput';
import { TodoProvider } from '@/contexts/TodoContext';

describe('TodoInput', () => {
  it('renders input fields and button', () => {
    render(
      <TodoProvider>
        <TodoInput />
      </TodoProvider>
    );

    expect(screen.getByPlaceholderText('新しいタスクを入力...')).toBeInTheDocument();
    expect(screen.getByLabelText('開始日時')).toBeInTheDocument();
    expect(screen.getByLabelText('期限')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '追加' })).toBeInTheDocument();
  });

  it('clears inputs after submission', async () => {
    const user = userEvent.setup();
    render(
      <TodoProvider>
        <TodoInput />
      </TodoProvider>
    );

    const input = screen.getByPlaceholderText('新しいタスクを入力...');
    const button = screen.getByRole('button', { name: '追加' });

    await user.type(input, 'Test Task');
    await user.click(button);

    expect(input).toHaveValue('');
  });

  it('does not submit when text is empty', async () => {
    const user = userEvent.setup();
    render(
      <TodoProvider>
        <TodoInput />
      </TodoProvider>
    );

    const button = screen.getByRole('button', { name: '追加' });
    await user.click(button);

    // Input should still be empty (no error)
    expect(screen.getByPlaceholderText('新しいタスクを入力...')).toHaveValue('');
  });
});
