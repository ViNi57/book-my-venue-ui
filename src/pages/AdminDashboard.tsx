import { useState } from 'react';
import { 
  Users, Store, TrendingUp, Shield, 
  Clock, CheckCircle, UserCheck, UserX 
} from 'lucide-react';
import { usePartnershipRequests, useApprovePartnershipRequest, useRejectPartnershipRequest } from '@/hooks/usePartnership';
import { useAllUsers } from '@/hooks/useUser';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import type { PartnershipRequestDTO } from '@/api/partnership.service';

export const AdminDashboard = () => {
  const [requestStatus, setRequestStatus] = useState<'PENDING' | 'APPROVED' | 'REJECTED' | 'ALL'>('PENDING');
  const [selectedRequest, setSelectedRequest] = useState<PartnershipRequestDTO | null>(null);
  const [approvalDialog, setApprovalDialog] = useState(false);
  const [rejectionDialog, setRejectionDialog] = useState(false);
  const [userId, setUserId] = useState('');
  const [notes, setNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  const { data: requestsData, isLoading: requestsLoading, error: requestsError } = usePartnershipRequests(requestStatus);
  const { data: usersData, error: usersError } = useAllUsers();
  const approveRequest = useApprovePartnershipRequest();
  const rejectRequest = useRejectPartnershipRequest();

  // Log errors for debugging
  if (requestsError) {
    console.error('Partnership requests error:', requestsError);
  }
  if (usersError) {
    console.error('Users error:', usersError);
  }

  const pendingRequests = requestsData?.content.filter(r => r.status === 'PENDING') || [];
  const approvedRequests = requestsData?.content.filter(r => r.status === 'APPROVED') || [];
  const rejectedRequests = requestsData?.content.filter(r => r.status === 'REJECTED') || [];

  const handleApprove = async () => {
    if (!selectedRequest || !userId) {
      toast.error('Please enter a valid user ID');
      return;
    }

    try {
      await approveRequest.mutateAsync({
        id: selectedRequest.id,
        data: { userId: parseInt(userId), notes }
      });
      setApprovalDialog(false);
      setSelectedRequest(null);
      setUserId('');
      setNotes('');
    } catch (error) {
      // Error handled by mutation
    }
  };

  const handleReject = async () => {
    if (!selectedRequest || !rejectionReason) {
      toast.error('Please enter a rejection reason');
      return;
    }

    try {
      await rejectRequest.mutateAsync({
        id: selectedRequest.id,
        data: { reason: rejectionReason }
      });
      setRejectionDialog(false);
      setSelectedRequest(null);
      setRejectionReason('');
    } catch (error) {
      // Error handled by mutation
    }
  };

  const stats = [
    {
      title: 'Total Users',
      value: usersData?.metadata.totalElements || 0,
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Pending Requests',
      value: pendingRequests.length,
      icon: Clock,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      title: 'Approved Requests',
      value: approvedRequests.length,
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Total Requests',
      value: requestsData?.metadata.totalElements || 0,
      icon: TrendingUp,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-600">Pending</Badge>;
      case 'APPROVED':
        return <Badge variant="default" className="bg-green-500/10 text-green-600">Approved</Badge>;
      case 'REJECTED':
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Shield className="h-6 w-6 text-accent" />
            </div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          </div>
          <p className="text-muted-foreground">
            Manage partnership requests and monitor platform activity
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partnership Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5" />
              Partnership Requests
            </CardTitle>
            <CardDescription>
              Review and manage venue owner partnership applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={requestStatus} onValueChange={(v) => setRequestStatus(v as any)}>
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="PENDING">
                  Pending ({pendingRequests.length})
                </TabsTrigger>
                <TabsTrigger value="APPROVED">
                  Approved ({approvedRequests.length})
                </TabsTrigger>
                <TabsTrigger value="REJECTED">
                  Rejected ({rejectedRequests.length})
                </TabsTrigger>
                <TabsTrigger value="ALL">
                  All ({requestsData?.metadata.totalElements || 0})
                </TabsTrigger>
              </TabsList>

              <TabsContent value={requestStatus} className="space-y-4">
                {requestsLoading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-32 w-full" />
                  ))
                ) : requestsError ? (
                  <div className="text-center py-12">
                    <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
                      <Store className="h-8 w-8 text-destructive" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Failed to Load Requests</h3>
                    <p className="text-muted-foreground mb-4">
                      {(requestsError as any)?.response?.data?.message || 'Unable to connect to backend'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Make sure backend is running on <code className="bg-muted px-2 py-1 rounded">http://localhost:8080</code>
                    </p>
                  </div>
                ) : requestsData?.content.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Store className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No partnership requests found</p>
                  </div>
                ) : (
                  requestsData?.content.map((request) => (
                    <Card key={request.id} className="border-2">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 space-y-3">
                            <div className="flex items-center gap-3">
                              <h3 className="text-lg font-semibold">{request.businessName}</h3>
                              {getStatusBadge(request.status)}
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Owner</p>
                                <p className="font-medium">{request.ownerName}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Email</p>
                                <p className="font-medium">{request.email}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Phone</p>
                                <p className="font-medium">{request.phoneNumber}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Location</p>
                                <p className="font-medium">{request.city}, {request.state}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Venue Types</p>
                                <p className="font-medium">{request.venueTypes}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Number of Venues</p>
                                <p className="font-medium">{request.numberOfVenues}</p>
                              </div>
                            </div>

                            <div>
                              <p className="text-muted-foreground text-sm mb-1">Message</p>
                              <p className="text-sm">{request.message}</p>
                            </div>

                            <div className="text-xs text-muted-foreground">
                              Submitted {new Date(request.createdAt).toLocaleString()}
                            </div>

                            {request.status !== 'PENDING' && (
                              <div className="pt-2 border-t">
                                <p className="text-sm text-muted-foreground">
                                  {request.status === 'APPROVED' ? 'Approved' : 'Rejected'} on{' '}
                                  {request.reviewedAt && new Date(request.reviewedAt).toLocaleString()}
                                  {request.reviewNotes && ` - ${request.reviewNotes}`}
                                </p>
                              </div>
                            )}
                          </div>

                          {request.status === 'PENDING' && (
                            <div className="flex flex-col gap-2 ml-4">
                              <Button
                                size="sm"
                                onClick={() => {
                                  setSelectedRequest(request);
                                  setApprovalDialog(true);
                                }}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <UserCheck className="mr-2 h-4 w-4" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => {
                                  setSelectedRequest(request);
                                  setRejectionDialog(true);
                                }}
                              >
                                <UserX className="mr-2 h-4 w-4" />
                                Reject
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Approval Dialog */}
        <Dialog open={approvalDialog} onOpenChange={setApprovalDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Approve Partnership Request</DialogTitle>
              <DialogDescription>
                Approve {selectedRequest?.businessName} and assign venue owner role
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="userId">User ID *</Label>
                <Input
                  id="userId"
                  type="number"
                  placeholder="Enter user ID to assign role"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  The user must already be registered. Find their user ID from the email: {selectedRequest?.email}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Add any notes about this approval..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setApprovalDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleApprove} disabled={approveRequest.isPending} className="bg-green-600 hover:bg-green-700">
                {approveRequest.isPending ? 'Approving...' : 'Approve & Assign Role'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Rejection Dialog */}
        <Dialog open={rejectionDialog} onOpenChange={setRejectionDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reject Partnership Request</DialogTitle>
              <DialogDescription>
                Reject {selectedRequest?.businessName} with a reason
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="reason">Rejection Reason *</Label>
                <Textarea
                  id="reason"
                  placeholder="Enter the reason for rejection..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={4}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setRejectionDialog(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleReject} disabled={rejectRequest.isPending}>
                {rejectRequest.isPending ? 'Rejecting...' : 'Reject Request'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

