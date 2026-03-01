import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { routes } from '@/constants/routes';
import { RegisterForm } from '../components/RegisterForm';

export function RegisterPage() {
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
      <div className="w-full max-w-md border-4 border-black bg-[#0f0f1e] p-6 shadow-[8px_8px_0_0_#000]">
        <h2 className="text-[#00f5d4] text-sm mb-4 border-b-2 border-[#00f5d4] pb-2">
          BIDQUEST — REGISTER
        </h2>
        <RegisterForm />
      </div>
    </div>
  );
}
