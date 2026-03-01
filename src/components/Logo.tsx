import { Link } from 'react-router-dom';

interface LogoProps {
  /** Wrap in Link to this path (e.g. /home). Omit to render as plain div. */
  to?: string;
  className?: string;
  /** Show "BidQuest" text next to the gavel (default true) */
  showText?: boolean;
}

export function Logo({ to, className = '', showText = true }: LogoProps) {
  const content = (
    <>
      <img
        src="/gavel.png"
        alt=""
        className="h-6 w-6 sm:h-7 sm:w-7 shrink-0 object-contain"
        style={{ imageRendering: 'pixelated' }}
      />
      {showText && (
        <span className="font-bold uppercase text-[1em]">BidQuest</span>
      )}
    </>
  );

  const wrapperClass = `inline-flex items-center gap-2 text-[#00f5d4] hover:text-[#2ec4b6] text-base sm:text-lg ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={wrapperClass}>
        {content}
      </Link>
    );
  }

  return <div className={wrapperClass}>{content}</div>;
}
