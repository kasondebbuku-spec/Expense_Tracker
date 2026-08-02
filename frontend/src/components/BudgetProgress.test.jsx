import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BudgetProgress from './BudgetProgress';

describe('BudgetProgress — status thresholds', () => {
  it('shows "On track" (good) when under 80%', () => {
    render(<BudgetProgress overall={null} byCategory={[
      { category: 'Food', budget: 100, spent: 79 },
    ]} />);

    expect(screen.getByText('On track · 79%')).toBeInTheDocument();
  });

  it('shows "Near limit" (warning) at exactly 80%', () => {
    render(<BudgetProgress overall={null} byCategory={[
      { category: 'Food', budget: 100, spent: 80 },
    ]} />);

    expect(screen.getByText('Near limit · 80%')).toBeInTheDocument();
  });

  it('shows "Near limit" (warning) at exactly 100%', () => {
    render(<BudgetProgress overall={null} byCategory={[
      { category: 'Food', budget: 100, spent: 100 },
    ]} />);

    expect(screen.getByText('Near limit · 100%')).toBeInTheDocument();
  });

  it('shows "Over budget" (critical) just past 100%', () => {
    render(<BudgetProgress overall={null} byCategory={[
      { category: 'Food', budget: 100, spent: 101 },
    ]} />);

    expect(screen.getByText('Over budget · 101%')).toBeInTheDocument();
  });

  it('caps the visual fill width at 100% even when over budget', () => {
    const { container } = render(<BudgetProgress overall={null} byCategory={[
      { category: 'Food', budget: 100, spent: 250 },
    ]} />);

    const fill = container.querySelector('.budget-fill');
    expect(fill.style.width).toBe('100%');
  });

  it('shows "no budget set" for a category with spend but no budget, without a progress bar', () => {
    const { container } = render(<BudgetProgress overall={null} byCategory={[
      { category: 'Entertainment', budget: null, spent: 15 },
    ]} />);

    expect(screen.getByText('K15.00 spent · no budget set')).toBeInTheDocument();
    expect(container.querySelector('.budget-track')).not.toBeInTheDocument();
  });

  it('renders the Overall row ahead of category rows when present', () => {
    render(<BudgetProgress
      overall={{ budget: 200, spent: 50 }}
      byCategory={[{ category: 'Food', budget: 100, spent: 30 }]}
    />);

    const names = screen.getAllByText(/Overall|Food/).map((el) => el.textContent);
    expect(names).toEqual(['Overall', 'Food']);
  });

  it('shows an empty state when there is nothing to show at all', () => {
    render(<BudgetProgress overall={null} byCategory={[]} />);
    expect(screen.getByText('No budgets set for this month yet.')).toBeInTheDocument();
  });
});
