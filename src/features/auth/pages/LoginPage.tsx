import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { routes } from '@/constants/routes';
import { Logo } from '@/components/Logo';
import { LoginForm } from '../components/LoginForm';

export function LoginPage() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1b1b2f] flex items-center justify-center">
        <p className="text-[#00f5d4] font-bold animate-pulse">LOADING...</p>
      </div>
    );
  }
  if (isAuthenticated) return <Navigate to={routes.home} replace />;
  return (
    <div className="min-h-screen bg-[#1b1b2f] flex items-center justify-center p-4">
      {/* Background effects – same as reference */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 size-32 bg-[#00f5d4]/20 blur-3xl" />
        <div className="absolute bottom-20 right-20 size-32 bg-[#ff206e]/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-40 bg-[#ffe66d]/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo – text version (reference uses image) */}
        <div className="flex justify-center mb-8">
          <div className="border-4 border-black bg-[#0f0f1e] p-6 shadow-[12px_12px_0_0_#000] flex items-center justify-center gap-3">
            <Logo showText className="text-[#00f5d4] text-xl [&:hover]:text-[#00f5d4]" />
          </div>
        </div>

        {/* Login form container – same structure as reference */}
        <div className="border-4 border-black bg-[#0f0f1e] shadow-[12px_12px_0_0_#000]">
          {/* Header */}
          <div className="border-b-4 border-black bg-[#1b1b2f] p-6">
            <h2 className="text-[#00f5d4] text-xl text-center mb-2">
              PLAYER LOGIN
            </h2>
            <p className="text-[#8b8b9f] text-[0.65rem] text-center leading-relaxed">
              ENTER YOUR CREDENTIALS TO START
            </p>
          </div>

          <LoginForm />
        </div>

        {/* Footer – same as reference */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="size-2 bg-[#2ec4b6] animate-[blink_1s_ease-in-out_infinite]" />
          <p className="text-[#8b8b9f] text-[0.65rem]">
            INSERT COIN TO CONTINUE
          </p>
          <div className="size-2 bg-[#2ec4b6] animate-[blink_1s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
