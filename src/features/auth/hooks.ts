import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { routes } from '@/constants/routes';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { login as loginApi, register as registerApi, getErrorMessage } from './api';

export function useLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      login(data.user, data.access_token);
      showToast('Welcome back!', 'success');
      navigate(routes.home, { replace: true });
    },
    onError: (error) => {
      showToast(getErrorMessage(error), 'error');
    },
  });
}

export function useRegister() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: registerApi,
    onSuccess: (data) => {
      login(data.user, data.access_token);
      showToast('Account created!', 'success');
      navigate(routes.home, { replace: true });
    },
    onError: (error) => {
      showToast(getErrorMessage(error), 'error');
    },
  });
}
