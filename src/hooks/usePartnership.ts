import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { partnershipService, type PartnershipRequest, type ApprovalRequest, type RejectionRequest } from '@/api/partnership.service';
import { toast } from 'sonner';

export const QUERY_KEY = 'partnerships';

export const useSubmitPartnershipRequest = () => {
  return useMutation({
    mutationFn: (data: PartnershipRequest) => partnershipService.submitRequest(data),
    onSuccess: () => {
      toast.success('Partnership request submitted successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to submit partnership request');
    },
  });
};

export const usePartnershipRequests = (
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'ALL' = 'ALL',
  page = 0,
  size = 20
) => {
  return useQuery({
    queryKey: [QUERY_KEY, 'list', status, page, size],
    queryFn: () => partnershipService.getAllRequests(status, page, size),
  });
};

export const usePartnershipRequest = (id: number) => {
  return useQuery({
    queryKey: [QUERY_KEY, id],
    queryFn: () => partnershipService.getRequestById(id),
    enabled: !!id,
  });
};

export const useApprovePartnershipRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: ApprovalRequest }) =>
      partnershipService.approveRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
      toast.success('Partnership request approved successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to approve request');
    },
  });
};

export const useRejectPartnershipRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: RejectionRequest }) =>
      partnershipService.rejectRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
      toast.success('Partnership request rejected');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to reject request');
    },
  });
};


