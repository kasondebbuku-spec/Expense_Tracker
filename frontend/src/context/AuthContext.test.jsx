import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { AuthProvider, useAuth } from './AuthContext';
import * as authApi from '../api/auth';

vi.mock('../api/auth');

function Probe() {
  const { user, loading, login, register, logout } = useAuth();
  return (
    <div>
      <span data-testid="loading">{String(loading)}</span>
      <span data-testid="user">{user ? user.username : 'none'}</span>
      <button onClick={() => login({ username: 'jane', password: 'secret123' })}>login</button>
      <button onClick={() => register({ username: 'jane', password: 'secret123', full_name: 'Jane' })}>register</button>
      <button onClick={logout}>logout</button>
    </div>
  );
}

const renderWithProvider = () =>
  render(
    <AuthProvider>
      <Probe />
    </AuthProvider>
  );

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
});

describe('AuthProvider — initial load', () => {
  it('finishes loading with no user when there is no stored token', async () => {
    renderWithProvider();

    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'));
    expect(screen.getByTestId('user')).toHaveTextContent('none');
    expect(authApi.getMe).not.toHaveBeenCalled();
  });

  it('loads the current user when a token is already stored', async () => {
    localStorage.setItem('token', 'existing-token');
    authApi.getMe.mockResolvedValue({ username: 'jane' });

    renderWithProvider();

    await waitFor(() => expect(screen.getByTestId('user')).toHaveTextContent('jane'));
  });

  it('clears the stored token if it is invalid', async () => {
    localStorage.setItem('token', 'bad-token');
    authApi.getMe.mockRejectedValue(new Error('401'));

    renderWithProvider();

    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'));
    expect(localStorage.getItem('token')).toBeNull();
    expect(screen.getByTestId('user')).toHaveTextContent('none');
  });
});

describe('AuthProvider — login/register/logout', () => {
  it('login stores the token and sets the user', async () => {
    const user = userEvent.setup();
    authApi.login.mockResolvedValue({ user: { username: 'jane' }, token: 'abc123' });

    renderWithProvider();
    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'));

    await user.click(screen.getByText('login'));

    await waitFor(() => expect(screen.getByTestId('user')).toHaveTextContent('jane'));
    expect(localStorage.getItem('token')).toBe('abc123');
  });

  it('register creates the account then logs in with the same credentials', async () => {
    const user = userEvent.setup();
    authApi.register.mockResolvedValue({ username: 'jane' });
    authApi.login.mockResolvedValue({ user: { username: 'jane' }, token: 'abc123' });

    renderWithProvider();
    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'));

    await user.click(screen.getByText('register'));

    expect(authApi.register).toHaveBeenCalledWith({
      username: 'jane', password: 'secret123', full_name: 'Jane',
    });
    await waitFor(() =>
      expect(authApi.login).toHaveBeenCalledWith({ username: 'jane', password: 'secret123' })
    );
    await waitFor(() => expect(screen.getByTestId('user')).toHaveTextContent('jane'));
  });

  it('logout clears the token and user', async () => {
    const user = userEvent.setup();
    localStorage.setItem('token', 'existing-token');
    authApi.getMe.mockResolvedValue({ username: 'jane' });

    renderWithProvider();
    await waitFor(() => expect(screen.getByTestId('user')).toHaveTextContent('jane'));

    await user.click(screen.getByText('logout'));

    expect(localStorage.getItem('token')).toBeNull();
    expect(screen.getByTestId('user')).toHaveTextContent('none');
  });
});
