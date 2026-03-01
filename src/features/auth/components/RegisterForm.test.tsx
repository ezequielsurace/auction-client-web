import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { RegisterForm } from './RegisterForm';
import * as authHooks from '../hooks';

vi.mock('../hooks', () => ({
  useRegister: vi.fn(),
}));

function wrap(ui: React.ReactElement) {
  return <MemoryRouter>{ui}</MemoryRouter>;
}

describe('RegisterForm', () => {
  const mockMutate = vi.fn();

  beforeEach(() => {
    vi.mocked(authHooks.useRegister).mockReturnValue({
      mutate: mockMutate,
      isPending: false,
      isError: false,
      isSuccess: false,
      data: undefined,
      error: null,
      variables: undefined,
      context: undefined,
      reset: vi.fn(),
      submit: vi.fn(),
      isIdle: true,
      status: 'idle',
      failureCount: 0,
      failureReason: null,
      isPaused: false,
      submittedAt: 0,
      isSubmitted: false,
      isStalled: false,
      tried: false,
    } as ReturnType<typeof authHooks.useRegister>);
    mockMutate.mockClear();
  });

  it('renders name, email, password and avatar URL fields', () => {
    render(wrap(<RegisterForm />));
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/avatar url/i)).toBeInTheDocument();
  });

  it('renders REGISTER button', () => {
    render(wrap(<RegisterForm />));
    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
  });

  it('submits with name, email, password and optional avatarUrl', async () => {
    render(wrap(<RegisterForm />));
    await userEvent.type(screen.getByPlaceholderText('Your name'), 'Jane');
    await userEvent.type(screen.getByPlaceholderText('you@example.com'), 'jane@example.com');
    await userEvent.type(screen.getByPlaceholderText('••••••••'), 'secret123');
    await userEvent.click(screen.getByRole('button', { name: /register/i }));

    expect(mockMutate).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Jane',
        email: 'jane@example.com',
        password: 'secret123',
      })
    );
  });

  it('includes avatarUrl when provided', async () => {
    render(wrap(<RegisterForm />));
    await userEvent.type(screen.getByPlaceholderText('Your name'), 'Jane');
    await userEvent.type(screen.getByPlaceholderText('you@example.com'), 'jane@example.com');
    await userEvent.type(screen.getByPlaceholderText('••••••••'), 'secret123');
    await userEvent.type(
      screen.getByLabelText(/avatar url/i),
      'https://example.com/avatar.png'
    );
    await userEvent.click(screen.getByRole('button', { name: /register/i }));

    expect(mockMutate).toHaveBeenCalledWith(
      expect.objectContaining({
        avatarUrl: 'https://example.com/avatar.png',
      })
    );
  });
});
