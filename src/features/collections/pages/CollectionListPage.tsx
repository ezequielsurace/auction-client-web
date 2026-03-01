import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { routes } from '@/constants/routes';
import { Logo } from '@/components/Logo';
import { HeaderUserAvatar } from '@/components/ui/UserAvatar';
import { useAuth } from '@/context/AuthContext';
import { useCollections } from '../hooks';
import { CollectionCard } from '../components/CollectionCard';
import { CollectionGridSkeleton } from '../components/CollectionGridSkeleton';
import {
  CollectionFilters,
  type CollectionFiltersState,
} from '../components/CollectionFilters';
import type { CollectionsQueryParams } from '@/types/api';

function LogoutButton() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => {
        logout();
        navigate(routes.root, { replace: true });
      }}
      className="border-4 border-black bg-[#e71d36] px-3 py-1.5 sm:px-6 sm:py-2 text-white text-[0.65rem] sm:text-xs
                 shadow-[4px_4px_0_0_#000] transition-all duration-75
                 hover:bg-[#ff206e] hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                 active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]"
    >
      LOGOUT
    </button>
  );
}

export function CollectionListPage() {
  const { user, isAuthenticated } = useAuth();
  const [filters, setFilters] = useState<CollectionFiltersState>({});
  const queryParams: CollectionsQueryParams = useMemo(
    () => ({
      status: filters.status,
      minPrice: filters.min_price?.trim() || undefined,
      maxPrice: filters.max_price?.trim() || undefined,
    }),
    [filters]
  );
  const { data: collections = [], isLoading, error } = useCollections(queryParams);

  return (
    <div className="min-h-screen bg-[#1b1b2f]">
      {/* Header – same style as Retro 8-Bit reference */}
      <header className="border-b-4 border-black bg-[#0f0f1e] px-3 py-3 sm:px-4 sm:py-4">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Logo to={routes.home} className="shrink-0" />
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 md:gap-6 min-w-0">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2 sm:gap-3 border-4 border-black bg-[#1b1b2f] px-2 py-1.5 sm:px-4 sm:py-2 shadow-[4px_4px_0_0_#000] shrink-0 min-w-0">
                    <HeaderUserAvatar user={user} variant="home" />
                    <span className="text-white text-[0.65rem] sm:text-xs truncate max-w-[80px] sm:max-w-none" title={user?.name ?? 'User'}>
                      {user?.name?.toUpperCase() ?? 'USER'}
                    </span>
                  </div>
                  <Link to={routes.myCollections} className="shrink-0">
                    <button
                      type="button"
                      className="border-4 border-black bg-[#ff206e] px-3 py-1.5 sm:px-4 sm:py-2 text-white text-[0.65rem] sm:text-xs
                               shadow-[4px_4px_0_0_#000] hover:shadow-[6px_6px_0_0_#000]
                               hover:translate-x-[-2px] hover:translate-y-[-2px]"
                    >
                      MY COLLECTIONS
                    </button>
                  </Link>
                  <div className="shrink-0">
                    <LogoutButton />
                  </div>
                </>
              ) : (
                <>
                  <Link to={routes.login} className="shrink-0">
                    <button
                      type="button"
                      className="border-4 border-black bg-[#00f5d4] px-4 py-1.5 sm:px-6 sm:py-2 text-black text-[0.65rem] sm:text-xs
                               shadow-[4px_4px_0_0_#000] transition-all duration-75
                               hover:bg-[#2ec4b6] hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                               active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]"
                    >
                      LOGIN
                    </button>
                  </Link>
                  <Link to={routes.register} className="shrink-0">
                    <button
                      type="button"
                      className="border-4 border-black bg-[#ff206e] px-4 py-1.5 sm:px-6 sm:py-2 text-white text-[0.65rem] sm:text-xs
                               shadow-[4px_4px_0_0_#000] transition-all duration-75
                               hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                               active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]"
                    >
                      REGISTER
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:p-6 space-y-6">
        <CollectionFilters value={filters} onChange={setFilters} />

        {isLoading && <CollectionGridSkeleton />}
        {error && (
          <div className="border-4 border-black bg-[#0f0f1e] p-4 shadow-[4px_4px_0_0_#000]">
            <p className="text-[#e71d36] text-xs">
              FAILED TO LOAD COLLECTIONS. TRY AGAIN.
            </p>
          </div>
        )}
        {!isLoading && !error && collections.length === 0 && (
          <div className="border-4 border-black bg-[#0f0f1e] p-6 shadow-[4px_4px_0_0_#000]">
            <p className="text-[#8b8b9f] text-xs">NO COLLECTIONS FOUND.</p>
          </div>
        )}
        {!isLoading && !error && collections.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((c) => (
              <CollectionCard key={c.id} collection={c} />
            ))}
          </div>
        )}
      </main>

      {/* Footer – same as reference */}
      <footer className="border-t-4 border-black bg-[#0f0f1e] py-6 mt-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-center gap-2">
            <div className="size-2 bg-[#2ec4b6] animate-[blink_1s_ease-in-out_infinite]" />
            <p className="text-[#8b8b9f] text-[0.65rem]">
              BIDQUEST v1.0 - PRESS START TO CONTINUE
            </p>
            <div className="size-2 bg-[#2ec4b6] animate-[blink_1s_ease-in-out_infinite]" />
          </div>
        </div>
      </footer>
    </div>
  );
}
