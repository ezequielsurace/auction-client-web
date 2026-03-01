import { forwardRef, type InputHTMLAttributes } from 'react';

export interface PixelInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const PixelInput = forwardRef<HTMLInputElement, PixelInputProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const inputId = id ?? `input-${Math.random().toString(36).slice(2, 9)}`;
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-[0.65rem] uppercase text-[#8b8b9f] mb-1"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={[
            'w-full px-3 py-2 text-[0.65rem]',
            'bg-[#1b1b2f] text-white border-2 border-black rounded-none',
            'focus:outline-none focus:border-[#00f5d4] focus:ring-0',
            'placeholder:text-[#8b8b9f]',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error ? 'border-[#e71d36]' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />
        {error && (
          <p className="mt-1 text-[0.65rem] text-[#e71d36]">{error}</p>
        )}
      </div>
    );
  }
);

PixelInput.displayName = 'PixelInput';
