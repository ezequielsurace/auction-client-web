import { useState } from 'react';
import { Link } from 'react-router-dom';
import { routes } from '@/constants/routes';
import { Lock, Mail } from 'lucide-react';
import { useLogin } from '../hooks';
import { getErrorMessage } from '../api';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const loginMutation = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

  const error = loginMutation.isError
    ? getErrorMessage(loginMutation.error)
    : '';

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      {/* Email – same layout as reference (label + icon input) */}
      <div className="space-y-3">
        <label htmlFor="email" className="text-white text-xs block">
          EMAIL
        </label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00f5d4]">
            <Mail className="size-5" />
          </div>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ENTER EMAIL"
            className="w-full border-4 border-black bg-[#1b1b2f] pl-12 pr-4 py-4 text-white text-sm
                     focus:outline-none focus:border-[#00f5d4] focus:shadow-[0_0_20px_rgba(0,245,212,0.3)]
                     transition-all duration-200 placeholder:text-[#8b8b9f]"
            required
            autoComplete="email"
          />
        </div>
      </div>

      {/* Password – same as reference */}
      <div className="space-y-3">
        <label htmlFor="password" className="text-white text-xs block">
          PASSWORD
        </label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00f5d4]">
            <Lock className="size-5" />
          </div>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="ENTER PASSWORD"
            className="w-full border-4 border-black bg-[#1b1b2f] pl-12 pr-4 py-4 text-white text-sm
                     focus:outline-none focus:border-[#00f5d4] focus:shadow-[0_0_20px_rgba(0,245,212,0.3)]
                     transition-all duration-200 placeholder:text-[#8b8b9f]"
            required
            autoComplete="current-password"
          />
        </div>
      </div>

      {/* Error message – same as reference */}
      {error && (
        <div className="border-4 border-[#e71d36] bg-[#e71d36]/10 p-4 animate-[blink_0.5s_ease-in-out_3]">
          <p className="text-[#e71d36] text-xs text-center">{error}</p>
        </div>
      )}

      {/* Submit button – same style as reference (START GAME → LOGIN) */}
      <button
        type="submit"
        disabled={loginMutation.isPending}
        className="w-full border-4 border-black bg-[#2ec4b6] px-6 py-4 text-black text-sm
                 shadow-[6px_6px_0_0_#000] transition-all duration-75
                 hover:bg-[#00f5d4] hover:shadow-[8px_8px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                 active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]
                 disabled:opacity-50 disabled:pointer-events-none"
      >
        {loginMutation.isPending ? 'LOGGING IN...' : 'LOGIN'}
      </button>

      {/* Register link – styled like reference demo box */}
      <div className="border-2 border-[#ffe66d] bg-[#ffe66d]/5 p-4">
        <p className="text-[#8b8b9f] text-[0.65rem] text-center leading-relaxed">
          NO ACCOUNT?{' '}
          <Link
            to={routes.register}
            className="text-[#00f5d4] hover:text-[#2ec4b6] font-bold"
          >
            REGISTER HERE
          </Link>
        </p>
      </div>
    </form>
  );
}
