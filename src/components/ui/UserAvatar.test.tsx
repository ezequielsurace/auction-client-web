import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { UserAvatar, HeaderUserAvatar } from './UserAvatar';

describe('UserAvatar', () => {
  it('renders default pixel avatar when user is null', () => {
    const { container } = render(<UserAvatar user={null} />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders default pixel avatar when user has no avatarUrl', () => {
    const { container } = render(<UserAvatar user={{ name: 'Test', avatarUrl: null }} />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders img when user has avatarUrl', () => {
    const { container } = render(
      <UserAvatar user={{ name: 'Test', avatarUrl: 'https://example.com/avatar.png' }} />
    );
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', 'https://example.com/avatar.png');
  });

  it('applies sizeClassName', () => {
    const { container } = render(
      <UserAvatar user={null} sizeClassName="size-10" />
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('size-10');
  });
});

describe('HeaderUserAvatar', () => {
  it('renders default avatar when user has no avatarUrl', () => {
    render(<HeaderUserAvatar user={{ name: 'Admin', avatarUrl: '' }} />);
    const svg = document.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders img when user has avatarUrl', () => {
    const { container } = render(
      <HeaderUserAvatar
        user={{ name: 'Admin', avatarUrl: 'https://example.com/me.png' }}
      />
    );
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', 'https://example.com/me.png');
  });

  it('applies myCollections variant styles', () => {
    const { container } = render(
      <HeaderUserAvatar user={null} variant="myCollections" />
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('bg-[#ff206e]');
  });
});
