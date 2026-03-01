import type { ReactNode } from 'react';

export type StatusVariant = 'active' | 'ended' | 'closed' | 'cancelled' | 'pending' | 'accepted' | 'rejected';

const variantStyles: Record<StatusVariant, string> = {
  active: 'bg-[#2ec4b6] text-black border-black',
  ended: 'bg-[#8b8b9f] text-white border-black',
  closed: 'bg-[#8b8b9f] text-white border-black',
  cancelled: 'bg-[#e71d36] text-white border-black',
  pending: 'bg-[#ffe66d] text-black border-black',
  accepted: 'bg-[#2ec4b6] text-black border-black',
  rejected: 'bg-[#e71d36] text-white border-black',
};

export interface BadgeProps {
  variant: StatusVariant;
  children: ReactNode;
  className?: string;
}

export function Badge({ variant, children, className = '' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-block px-2 py-0.5 text-[0.65rem] font-bold uppercase border-2 border-black rounded-none',
        variantStyles[variant],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}

export function StatusBadge({
  status,
  className = '',
}: {
  status: string;
  className?: string;
}) {
  const v = status as StatusVariant;
  const variant = variantStyles[v] ? v : 'closed';
  return (
    <Badge variant={variant} className={className}>
      {status}
    </Badge>
  );
}
