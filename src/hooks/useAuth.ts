import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authService } from '@/api/auth.service';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';
import { extractErrorMessage } from '@/lib/error-handler';
import type { LoginRequest, RegisterRequest } from '@/types';

export const useLogin = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (response) => {
      login(response.user, response.accessToken, response.refreshToken);
      toast.success('Welcome back!');
      navigate('/venues');
    },
    onError: (error: any) => {
      const errorMessage = extractErrorMessage(error);
      toast.error(errorMessage);
    },
  });
};

export const useRegister = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (response) => {
      login(response.user, response.accessToken, response.refreshToken);
      toast.success('Account created successfully!');
      navigate('/venues');
    },
    onError: (error: any) => {
      const errorMessage = extractErrorMessage(error);
      toast.error(errorMessage);
    },
  });
};

export const useLogout = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      logout();
      toast.success('Logged out successfully');
      navigate('/login');
    },
    onError: (error: any) => {
      // Logout anyway on frontend even if backend fails
      logout();
      navigate('/login');
      console.error('Logout error:', error);
    },
  });
};

export const useRefreshToken = () => {
  const { refreshToken, setTokens } = useAuthStore();

  return useMutation({
    mutationFn: () => {
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
      return authService.refresh(refreshToken);
    },
    onSuccess: (response) => {
      setTokens(response.accessToken, response.refreshToken);
    },
    onError: (error) => {
      console.error('Token refresh failed:', error);
      // Will be handled by axios interceptor
    },
  });
};


