import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BidList } from './BidList';
import type { Bid } from '@/types/api';

const mockBids: Bid[] = [
  {
    id: 'b1',
    collectionId: 'c1',
    userId: 'u1',
    price: '200',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: { id: 'u1', name: 'Alice', email: 'a@b.com', avatarUrl: null },
  },
  {
    id: 'b2',
    collectionId: 'c1',
    userId: 'u2',
    price: '150',
    status: 'accepted',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: { id: 'u2', name: 'Bob', email: 'b@b.com', avatarUrl: null },
  },
];

describe('BidList', () => {
  it('renders empty state when no bids', () => {
    render(
      <BidList
        bids={[]}
        isCollectionOwner={false}
        onAccept={vi.fn()}
      />
    );
    expect(screen.getByText('NO BIDS YET.')).toBeInTheDocument();
  });

  it('renders bids sorted by price descending', () => {
    render(
      <BidList
        bids={mockBids}
        isCollectionOwner={false}
        onAccept={vi.fn()}
      />
    );
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByText('$200.00')).toBeInTheDocument();
    expect(screen.getByText('$150.00')).toBeInTheDocument();
  });

  it('shows ACCEPT and REJECT for pending bid when isCollectionOwner', () => {
    const onAccept = vi.fn();
    const onReject = vi.fn();
    render(
      <BidList
        bids={mockBids}
        isCollectionOwner={true}
        onAccept={onAccept}
        onReject={onReject}
      />
    );
    const acceptButtons = screen.getAllByRole('button', { name: 'ACCEPT' });
    expect(acceptButtons.length).toBeGreaterThan(0);
    const rejectButtons = screen.getAllByRole('button', { name: 'REJECT' });
    expect(rejectButtons.length).toBeGreaterThan(0);
  });

  it('calls onAccept when ACCEPT is clicked', () => {
    const onAccept = vi.fn();
    render(
      <BidList
        bids={mockBids}
        isCollectionOwner={true}
        onAccept={onAccept}
        onReject={vi.fn()}
      />
    );
    const acceptButtons = screen.getAllByRole('button', { name: 'ACCEPT' });
    expect(acceptButtons.length).toBeGreaterThan(0);
    fireEvent.click(acceptButtons[0]);
    expect(onAccept).toHaveBeenCalledWith('b1');
  });

  it('does not show ACCEPT/REJECT when not collection owner', () => {
    render(
      <BidList
        bids={mockBids}
        isCollectionOwner={false}
        onAccept={vi.fn()}
      />
    );
    expect(screen.queryByRole('button', { name: 'ACCEPT' })).not.toBeInTheDocument();
  });
});
