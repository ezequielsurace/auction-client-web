import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Logo } from './Logo';

function wrap(ui: React.ReactElement) {
  return <MemoryRouter>{ui}</MemoryRouter>;
}

describe('Logo', () => {
  it('renders image and BidQuest text by default', () => {
    render(wrap(<Logo to="/home" />));
    expect(screen.getByText('BidQuest')).toBeInTheDocument();
    const img = document.querySelector('img');
    expect(img).toHaveAttribute('src', '/gavel.png');
  });

  it('hides text when showText is false', () => {
    render(wrap(<Logo to="/home" showText={false} />));
    expect(screen.queryByText('BidQuest')).not.toBeInTheDocument();
  });

  it('renders as Link when to is provided', () => {
    render(wrap(<Logo to="/home" />));
    const link = screen.getByRole('link', { name: /bidquest/i });
    expect(link).toHaveAttribute('href', '/home');
  });

  it('renders as div when to is not provided', () => {
    render(<Logo />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText('BidQuest')).toBeInTheDocument();
  });
});
