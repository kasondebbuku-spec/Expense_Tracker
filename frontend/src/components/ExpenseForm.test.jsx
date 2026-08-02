import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect } from 'vitest';
import ExpenseForm from './ExpenseForm';

describe('ExpenseForm — creating an expense', () => {
  it('submits the entered values with amount coerced to a number', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue();

    render(<ExpenseForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText('Amount'), '12.5');
    await user.selectOptions(screen.getByLabelText('Category'), 'Transport');
    await user.type(screen.getByLabelText('Description'), 'Bus fare');
    await user.click(screen.getByRole('button', { name: 'Add expense' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    const [submitted] = onSubmit.mock.calls[0];
    expect(submitted.amount).toBe(12.5);
    expect(submitted.category).toBe('Transport');
    expect(submitted.description).toBe('Bus fare');
  });

  it('resets the form after a successful create', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue();

    render(<ExpenseForm onSubmit={onSubmit} />);

    const amountInput = screen.getByLabelText('Amount');
    await user.type(amountInput, '20');
    await user.click(screen.getByRole('button', { name: 'Add expense' }));

    await waitFor(() => expect(amountInput).toHaveValue(null));
  });

  it('shows the API error message and keeps the form filled in when the submit fails', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockRejectedValue({
      response: { data: { message: 'Amount must be positive' } },
    });

    render(<ExpenseForm onSubmit={onSubmit} />);

    const amountInput = screen.getByLabelText('Amount');
    await user.type(amountInput, '20');
    await user.click(screen.getByRole('button', { name: 'Add expense' }));

    expect(await screen.findByText('Amount must be positive')).toBeInTheDocument();
    expect(amountInput).toHaveValue(20);
  });

  it('calls onCancel when the cancel button is clicked', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();

    render(<ExpenseForm onSubmit={vi.fn()} onCancel={onCancel} />);
    await user.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('does not render a cancel button when onCancel is not provided', () => {
    render(<ExpenseForm onSubmit={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();
  });
});

describe('ExpenseForm — editing an existing expense', () => {
  it('pre-fills the form and shows a "Save changes" submit label', () => {
    render(
      <ExpenseForm
        initialValue={{ amount: 40, category: 'Rent', description: 'Room', expense_date: '2026-07-01' }}
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByLabelText('Amount')).toHaveValue(40);
    expect(screen.getByLabelText('Category')).toHaveValue('Rent');
    expect(screen.getByRole('button', { name: 'Save changes' })).toBeInTheDocument();
  });

  it('does not reset the form after a successful edit', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue();

    render(
      <ExpenseForm
        initialValue={{ amount: 40, category: 'Rent', description: 'Room', expense_date: '2026-07-01' }}
        onSubmit={onSubmit}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Save changes' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(screen.getByLabelText('Amount')).toHaveValue(40);
  });
});
