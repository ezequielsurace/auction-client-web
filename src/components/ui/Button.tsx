import { forwardRef, type ButtonHTMLAttributes } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
}

const variantStyles = {
  primary:
    'bg-[#00ff41] text-black border-[#00ff41] hover:bg-[#00cc34] hover:border-[#00cc34] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none',
  secondary:
    'bg-[#1a1a2e] text-[#00ffff] border-[#2d2d44] hover:bg-[#2d2d44] hover:border-[#00ffff] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none',
  danger:
    'bg-[#ff0040] text-white border-[#ff0040] hover:bg-[#cc0033] hover:border-[#cc0033] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none',
  ghost:
    'bg-transparent text-[#e0e0e0] border-[#2d2d44] hover:bg-[#2d2d44] hover:border-[#6b6b6b]',
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-[10px] shadow-[2px_2px_0_#000]',
  md: 'px-4 py-2 text-xs shadow-[3px_3px_0_#000]',
  lg: 'px-6 py-3 text-sm shadow-[4px_4px_0_#000]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      className = '',
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled ?? isLoading}
        className={[
          'inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wide',
          'border-2 rounded-none transition-all duration-100',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-0',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {isLoading ? (
          <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent animate-spin" />
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
