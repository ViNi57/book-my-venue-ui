import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService, type UpdateUserRequest } from '@/api/user.service';
import { QUERY_KEYS } from '@/lib/constants';
import { toast } from 'sonner';

export const useCurrentUser = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.USER, 'me'],
    queryFn: () => userService.getCurrentUser(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useUser = (id: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.USER, id],
    queryFn: () => userService.getUserById(id),
    enabled: !!id,
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateUserRequest }) =>
      userService.updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER] });
      toast.success('Profile updated successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => userService.deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER] });
      toast.success('User deleted successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete user');
    },
  });
};

export const useAllUsers = (
  page = 0,
  size = 20,
  sortBy = 'id',
  sortDir: 'ASC' | 'DESC' = 'ASC'
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.USER, 'all', page, size, sortBy, sortDir],
    queryFn: () => userService.getAllUsers(page, size, sortBy, sortDir),
  });
};

export const useSearchUsers = (
  term: string,
  page = 0,
  size = 20,
  sortBy = 'id',
  sortDir: 'ASC' | 'DESC' = 'ASC'
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.USER, 'search', term, page, size, sortBy, sortDir],
    queryFn: () => userService.searchUsers(term, page, size, sortBy, sortDir),
    enabled: !!term && term.length > 0,
  });
};

export const useAddRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, role }: { id: number; role: string }) =>
      userService.addRole(id, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER] });
      toast.success('Role added successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to add role');
    },
  });
};

export const useRemoveRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, role }: { id: number; role: string }) =>
      userService.removeRole(id, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER] });
      toast.success('Role removed successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to remove role');
    },
  });
};

