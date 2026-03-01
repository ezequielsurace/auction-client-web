import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { useAuth } from '@/context/AuthContext';

vi.mock('@/context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

function wrap(ui: React.ReactElement, initialEntry = '/protected') {
  return (
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/protected" element={ui} />
        <Route path="/login" element={<div>Login page</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ProtectedRoute', () => {
  it('shows LOADING when isLoading is true', () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: false,
      isLoading: true,
      user: null,
      access_token: null,
      login: vi.fn(),
      logout: vi.fn(),
      setUser: vi.fn(),
    });
    render(
      wrap(
        <ProtectedRoute>
          <div>Protected content</div>
        </ProtectedRoute>
      )
    );
    expect(screen.getByText('LOADING...')).toBeInTheDocument();
    expect(screen.queryByText('Protected content')).not.toBeInTheDocument();
  });

  it('redirects to login when not authenticated', () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: false,
      isLoading: false,
      user: null,
      access_token: null,
      login: vi.fn(),
      logout: vi.fn(),
      setUser: vi.fn(),
    });
    render(
      wrap(
        <ProtectedRoute>
          <div>Protected content</div>
        </ProtectedRoute>
      )
    );
    expect(screen.getByText('Login page')).toBeInTheDocument();
    expect(screen.queryByText('Protected content')).not.toBeInTheDocument();
  });

  it('renders children when authenticated', () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: true,
      isLoading: false,
      user: { id: '1', name: 'Test', email: 't@t.com' },
      access_token: 'token',
      login: vi.fn(),
      logout: vi.fn(),
      setUser: vi.fn(),
    });
    render(
      wrap(
        <ProtectedRoute>
          <div>Protected content</div>
        </ProtectedRoute>
      )
    );
    expect(screen.getByText('Protected content')).toBeInTheDocument();
  });
});
