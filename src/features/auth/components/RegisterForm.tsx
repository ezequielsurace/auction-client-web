import { useState } from 'react';
import { Link } from 'react-router-dom';
import { routes } from '@/constants/routes';
import { PixelInput } from '@/components/ui/PixelInput';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { useRegister } from '../hooks';

export function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const registerMutation = useRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate({
      name,
      email,
      password,
      avatarUrl: avatarUrl.trim() || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-sm">
      <PixelInput
        label="Name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        required
        autoComplete="name"
      />
      <PixelInput
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        required
        autoComplete="email"
      />
      <PixelInput
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
        required
        autoComplete="new-password"
        minLength={6}
      />
      <div className="space-y-2">
        <label className="text-[#00f5d4] text-[0.65rem] font-bold block">
          AVATAR
        </label>
        <div className="flex items-center gap-4">
          <UserAvatar
            user={{ avatarUrl: avatarUrl.trim() || null, name }}
            sizeClassName="size-14 sm:size-16"
            className="shrink-0"
          />
          <div className="flex-1 min-w-0">
            <PixelInput
              label="Avatar URL"
              type="url"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://..."
              autoComplete="off"
            />
          </div>
        </div>
        <p className="text-[#8b8b9f] text-[0.6rem]">
          LEAVE BLANK TO USE DEFAULT PIXEL AVATAR
        </p>
      </div>
      <div className="flex flex-col gap-2 pt-2">
        <button
          type="submit"
          disabled={registerMutation.isPending}
          className="w-full border-4 border-black bg-[#00f5d4] px-4 py-3 text-black text-xs
                   shadow-[4px_4px_0_0_#000] hover:bg-[#2ec4b6] hover:shadow-[6px_6px_0_0_#000]
                   hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-[2px_2px_0_0_#000]
                   active:translate-x-[2px] active:translate-y-[2px] disabled:opacity-50"
        >
          {registerMutation.isPending ? 'REGISTERING...' : 'REGISTER'}
        </button>
        <p className="text-[0.65rem] text-[#8b8b9f] text-center">
          ALREADY HAVE AN ACCOUNT?{' '}
          <Link to={routes.login} className="text-[#00f5d4] hover:text-[#2ec4b6]">
            LOGIN
          </Link>
        </p>
      </div>
    </form>
  );
}
