import { useState } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import {
  Calendar,
  MapPin,
  Users,
  IndianRupee,
  Eye,
  X,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react';
import { useBookings, useCancelBooking } from '@/hooks/useBookings';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { BookingStatus } from '@/types';
import { toast } from 'sonner';

export const MyBookings = () => {
  const { data: bookings, isLoading } = useBookings();
  const cancelBooking = useCancelBooking();
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState<number | null>(null);

  const handleCancelBooking = async () => {
    if (!selectedBookingId) return;

    try {
      await cancelBooking.mutateAsync(selectedBookingId);
      toast.success('Booking cancelled successfully');
      setCancelDialogOpen(false);
      setSelectedBookingId(null);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const getStatusIcon = (status: BookingStatus) => {
    switch (status) {
      case BookingStatus.CONFIRMED:
        return <CheckCircle className="h-4 w-4" />;
      case BookingStatus.PENDING:
        return <Clock className="h-4 w-4" />;
      case BookingStatus.CANCELLED:
        return <XCircle className="h-4 w-4" />;
      case BookingStatus.COMPLETED:
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusVariant = (status: BookingStatus): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (status) {
      case BookingStatus.CONFIRMED:
        return 'default';
      case BookingStatus.PENDING:
        return 'secondary';
      case BookingStatus.CANCELLED:
        return 'destructive';
      case BookingStatus.COMPLETED:
        return 'outline';
      default:
        return 'secondary';
    }
  };

  if (isLoading) {
    return (
      <div className="container py-8">
        <Skeleton className="mb-8 h-10 w-64" />
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-48 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground">
            Manage and track all your venue bookings
          </p>
        </div>

        {bookings && bookings.length > 0 ? (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <Card key={booking.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-4">
                    {/* Booking Info */}
                    <div className="md:col-span-3 p-6">
                      <div className="mb-4 flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold mb-1">
                            {booking.venue?.name || 'Venue'}
                          </h3>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <MapPin className="mr-1 h-4 w-4" />
                            {booking.venue?.city}
                          </div>
                        </div>
                        <Badge
                          variant={getStatusVariant(booking.status)}
                          className="flex items-center gap-1"
                        >
                          {getStatusIcon(booking.status)}
                          {booking.status}
                        </Badge>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3 mb-4">
                        <div className="flex items-start space-x-3">
                          <Calendar className="mt-0.5 h-5 w-5 text-muted-foreground" />
                          <div>
                            <div className="text-sm font-medium">Start</div>
                            <div className="text-sm text-muted-foreground">
                              {format(new Date(booking.startTime), 'PPP')}
                              <br />
                              {format(new Date(booking.startTime), 'p')}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3">
                          <Calendar className="mt-0.5 h-5 w-5 text-muted-foreground" />
                          <div>
                            <div className="text-sm font-medium">End</div>
                            <div className="text-sm text-muted-foreground">
                              {format(new Date(booking.endTime), 'PPP')}
                              <br />
                              {format(new Date(booking.endTime), 'p')}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3">
                          <Users className="mt-0.5 h-5 w-5 text-muted-foreground" />
                          <div>
                            <div className="text-sm font-medium">Guests</div>
                            <div className="text-sm text-muted-foreground">
                              {booking.guestCount} people
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center space-x-2 text-xl font-bold">
                          <IndianRupee className="h-5 w-5" />
                          <span>{booking.totalPrice.toLocaleString()}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <Link to={`/venues/${booking.venueId}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Venue
                            </Link>
                          </Button>
                          {booking.status === BookingStatus.CONFIRMED && (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => {
                                setSelectedBookingId(booking.id);
                                setCancelDialogOpen(true);
                              }}
                            >
                              <X className="mr-2 h-4 w-4" />
                              Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Venue Image */}
                    <div className="hidden md:block relative bg-muted">
                      {booking.venue?.images && booking.venue.images.length > 0 ? (
                        <img
                          src={booking.venue.images[0]}
                          alt={booking.venue.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Calendar className="h-12 w-12 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <Calendar className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
            <h3 className="mb-2 text-xl font-semibold">No bookings yet</h3>
            <p className="mb-6 text-muted-foreground">
              Start exploring venues and make your first booking!
            </p>
            <Button asChild>
              <Link to="/venues">Browse Venues</Link>
            </Button>
          </Card>
        )}
      </div>

      {/* Cancel Confirmation Dialog */}
      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Booking</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel this booking? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setCancelDialogOpen(false);
                setSelectedBookingId(null);
              }}
              disabled={cancelBooking.isPending}
            >
              Keep Booking
            </Button>
            <Button
              variant="destructive"
              onClick={handleCancelBooking}
              disabled={cancelBooking.isPending}
            >
              {cancelBooking.isPending ? 'Cancelling...' : 'Yes, Cancel Booking'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

