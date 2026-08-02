import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { vi, describe, it, expect } from 'vitest';
import ProtectedRoute from './ProtectedRoute';
import * as AuthContext from '../context/AuthContext';

vi.mock('../context/AuthContext', async () => {
  const actual = await vi.importActual('../context/AuthContext');
  return { ...actual, useAuth: vi.fn() };
});

const renderProtected = () =>
  render(
    <MemoryRouter initialEntries={['/expenses']}>
      <Routes>
        <Route path="/login" element={<div>Login page</div>} />
        <Route path="/expenses" element={
          <ProtectedRoute><div>Secret expenses</div></ProtectedRoute>
        } />
      </Routes>
    </MemoryRouter>
  );

describe('ProtectedRoute', () => {
  it('shows a loading state while auth is resolving', () => {
    AuthContext.useAuth.mockReturnValue({ user: null, loading: true });
    renderProtected();

    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.queryByText('Secret expenses')).not.toBeInTheDocument();
  });

  it('redirects to /login when there is no user', () => {
    AuthContext.useAuth.mockReturnValue({ user: null, loading: false });
    renderProtected();

    expect(screen.getByText('Login page')).toBeInTheDocument();
    expect(screen.queryByText('Secret expenses')).not.toBeInTheDocument();
  });

  it('renders the protected children when a user is present', () => {
    AuthContext.useAuth.mockReturnValue({ user: { username: 'jane' }, loading: false });
    renderProtected();

    expect(screen.getByText('Secret expenses')).toBeInTheDocument();
  });
});
