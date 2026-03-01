import { Link } from 'react-router-dom';
import { routes } from '@/constants/routes';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#1b1b2f] flex flex-col items-center justify-center gap-6 p-4">
      <p className="text-[#ff206e] font-bold text-xl uppercase">404</p>
      <p className="text-[#8b8b9f] text-xs">PAGE NOT FOUND.</p>
      <Link to={routes.home}>
        <button
          type="button"
          className="border-4 border-black bg-[#00f5d4] px-6 py-3 text-black text-xs
                   shadow-[4px_4px_0_0_#000] hover:bg-[#2ec4b6] hover:shadow-[6px_6px_0_0_#000]
                   hover:translate-x-[-2px] hover:translate-y-[-2px]"
        >
          BACK TO BIDQUEST
        </button>
      </Link>
    </div>
  );
}
