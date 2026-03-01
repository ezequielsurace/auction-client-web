import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Shield } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/Logo';
import { HeaderUserAvatar } from '@/components/ui/UserAvatar';
import { routes } from '@/constants/routes';

export function AdminHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(routes.login, { replace: true });
  };

  return (
    <header className="border-b-4 border-black bg-[#0f0f1e] px-3 py-3 sm:p-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 min-w-0">
            <Logo to={routes.myCollections} className="shrink-0" />
            <div className="border-l-4 border-black pl-2 sm:pl-4 shrink-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Shield className="size-4 sm:size-5 text-[#ff206e]" />
                <span className="text-[#ff206e] text-[0.65rem] sm:text-xs">MY COLLECTIONS</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4 md:gap-6 min-w-0">
            <div className="flex items-center gap-2 sm:gap-3 border-4 border-black bg-[#1b1b2f] px-2 py-1.5 sm:px-4 sm:py-2 shadow-[4px_4px_0_#000] shrink-0 min-w-0">
              <HeaderUserAvatar user={user} variant="myCollections" />
              <span className="text-white text-[0.65rem] sm:text-xs truncate max-w-[72px] sm:max-w-none" title={user?.name ?? 'User'}>
                {user?.name?.toUpperCase() ?? 'ADMIN'}
              </span>
            </div>

            <Link to={routes.home} className="shrink-0">
              <button
                type="button"
                className="border-4 border-black bg-[#2a2a3e] px-3 py-1.5 sm:px-4 sm:py-2 text-white text-[0.65rem] sm:text-xs
                         shadow-[4px_4px_0_0_#000] hover:bg-[#3a3a4e] hover:shadow-[6px_6px_0_0_#000]
                         hover:translate-x-[-2px] hover:translate-y-[-2px]"
              >
                VIEW SITE
              </button>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="border-4 border-black bg-[#e71d36] px-3 py-1.5 sm:px-6 sm:py-2 text-white text-[0.65rem] sm:text-xs
                       shadow-[4px_4px_0_0_#000] transition-all duration-75
                       hover:bg-[#ff206e] hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                       active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]"
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <LogOut className="size-3.5 sm:size-4" />
                LOGOUT
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
