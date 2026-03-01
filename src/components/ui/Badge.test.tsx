import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge, StatusBadge } from './Badge';

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge variant="active">ACTIVE</Badge>);
    expect(screen.getByText('ACTIVE')).toBeInTheDocument();
  });

  it('applies variant class for active', () => {
    const { container } = render(<Badge variant="active">ACTIVE</Badge>);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('bg-[#2ec4b6]');
  });

  it('applies variant class for rejected', () => {
    const { container } = render(<Badge variant="rejected">REJECTED</Badge>);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('bg-[#e71d36]');
  });

  it('applies custom className', () => {
    const { container } = render(
      <Badge variant="pending" className="custom-class">PENDING</Badge>
    );
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('custom-class');
  });
});

describe('StatusBadge', () => {
  it('renders status text', () => {
    render(<StatusBadge status="pending" />);
    expect(screen.getByText('pending')).toBeInTheDocument();
  });

  it('uses closed variant for unknown status', () => {
    const { container } = render(<StatusBadge status="unknown" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('bg-[#8b8b9f]');
  });
});
