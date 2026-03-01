import type { User } from '@/types/user';

/** Pixel-art style default avatar when no image URL. 16x16 blocky face. Uses currentColor. */
function DefaultPixelAvatar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      style={{ imageRendering: 'pixelated' }}
      aria-hidden
    >
      <rect x="3" y="2" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x="5" y="5" width="2" height="2" fill="currentColor" />
      <rect x="9" y="5" width="2" height="2" fill="currentColor" />
      <rect x="6" y="8" width="4" height="1" fill="currentColor" />
    </svg>
  );
}

interface UserAvatarProps {
  user: Pick<User, 'avatarUrl' | 'name'> | null | undefined;
  className?: string;
  /** Outer container class (for size). Defaults to size-6 sm:size-8. */
  sizeClassName?: string;
}

export function UserAvatar({
  user,
  className = '',
  sizeClassName = 'size-6 sm:size-8',
}: UserAvatarProps) {
  const containerClass = `flex flex-shrink-0 items-center justify-center overflow-hidden border-2 border-[#00f5d4] bg-[#1b1b2f] text-white text-[0.65rem] ${sizeClassName} ${className}`;

  if (user?.avatarUrl?.trim()) {
    return (
      <div className={containerClass}>
        <img
          src={user.avatarUrl}
          alt=""
          className="size-full object-cover"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
    );
  }

  return (
    <div className={containerClass}>
      <DefaultPixelAvatar className="size-full p-0.5" />
    </div>
  );
}

/** For use in headers where avatar is teal-border + pink background when no image (legacy style). */
interface HeaderUserAvatarProps {
  user: Pick<User, 'avatarUrl' | 'name'> | null | undefined;
  variant?: 'home' | 'myCollections';
  sizeClassName?: string;
}

export function HeaderUserAvatar({
  user,
  variant = 'home',
  sizeClassName = 'size-6 sm:size-8',
}: HeaderUserAvatarProps) {
  const borderBg = variant === 'myCollections' ? 'border-[#ff206e] bg-[#ff206e]' : 'border-[#00f5d4] bg-[#ff206e]';

  const containerClass = `flex flex-shrink-0 items-center justify-center overflow-hidden border-2 ${borderBg} ${sizeClassName}`;

  if (user?.avatarUrl?.trim()) {
    return (
      <div className={containerClass}>
        <img
          src={user.avatarUrl}
          alt=""
          className="size-full object-cover"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
    );
  }

  return (
    <div className={`${containerClass} text-white`}>
      <DefaultPixelAvatar className="size-full p-0.5" />
    </div>
  );
}
