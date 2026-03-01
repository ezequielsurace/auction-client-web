import type { ReactElement } from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { CollectionCard } from './CollectionCard';
import type { Collection } from '@/types/api';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockCollection: Collection = {
  id: '1',
  name: 'Test Collection',
  description: null,
  imageUrl: null,
  quantity: 10,
  startingPrice: '100',
  currentHighestBid: '150',
  status: 'active',
  endsAt: new Date(Date.now() + 86400000).toISOString(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  userId: 'user-1',
  bidCount: 3,
};

function wrap(ui: ReactElement) {
  return <MemoryRouter>{ui}</MemoryRouter>;
}

describe('CollectionCard', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('renders collection name', () => {
    render(wrap(<CollectionCard collection={mockCollection} />));
    expect(screen.getByText('Test Collection')).toBeInTheDocument();
  });

  it('renders quantity', () => {
    render(wrap(<CollectionCard collection={mockCollection} />));
    expect(screen.getByText(/QTY: 10 ITEMS/)).toBeInTheDocument();
  });

  it('renders VIEW BIDS button with count', () => {
    render(wrap(<CollectionCard collection={mockCollection} />));
    expect(screen.getByRole('button', { name: /VIEW BIDS \(3\)/ })).toBeInTheDocument();
  });

  it('navigates to collection detail when VIEW BIDS is clicked', async () => {
    render(wrap(<CollectionCard collection={mockCollection} />));
    await userEvent.click(screen.getByRole('button', { name: /VIEW BIDS/ }));
    expect(mockNavigate).toHaveBeenCalledWith('/collections/1');
  });

  it('renders owner when collection.user is provided', () => {
    const withOwner = {
      ...mockCollection,
      user: { id: 'u1', name: 'Alice', email: 'a@b.com', avatarUrl: null },
    };
    render(wrap(<CollectionCard collection={withOwner} />));
    expect(screen.getByText('Alice')).toBeInTheDocument();
  });
});
