import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import {
  MapPin,
  Users,
  IndianRupee,
  Calendar,
  Check,
  Building2,
  Wifi,
  Car,
  UtensilsCrossed,
  Projector,
  Music,
} from 'lucide-react';
import { useVenue } from '@/hooks/useVenues';
import { useCheckAvailability, useCreateBooking } from '@/hooks/useBookings';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

const amenityIcons: Record<string, any> = {
  WIFI: Wifi,
  PARKING: Car,
  CATERING: UtensilsCrossed,
  PROJECTOR: Projector,
  SOUND_SYSTEM: Music,
  AC: Check,
  STAGE: Check,
  GREEN_ROOM: Check,
};

export const VenueDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  
  const { data: venue, isLoading } = useVenue(Number(id));
  const checkAvailability = useCheckAvailability();
  const createBooking = useCreateBooking();

  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [bookingData, setBookingData] = useState({
    startTime: '',
    endTime: '',
    guestCount: '',
  });

  const handleCheckAvailability = async () => {
    if (!venue) return;

    try {
      const result = await checkAvailability.mutateAsync({
        venueId: venue.id,
        startTime: new Date(bookingData.startTime).toISOString(),
        endTime: new Date(bookingData.endTime).toISOString(),
      });

      if (result.available) {
        toast.success('Venue is available for selected dates!');
      } else {
        toast.error(result.message || 'Venue is not available for selected dates');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to check availability');
    }
  };

  const handleBooking = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to book a venue');
      navigate('/login');
      return;
    }

    if (!venue) return;

    try {
      await createBooking.mutateAsync({
        venueId: venue.id,
        startTime: new Date(bookingData.startTime).toISOString(),
        endTime: new Date(bookingData.endTime).toISOString(),
        guestCount: parseInt(bookingData.guestCount),
      });

      toast.success('Booking created successfully!');
      setBookingDialogOpen(false);
      navigate('/my-bookings');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create booking');
    }
  };

  if (isLoading) {
    return (
      <div className="container py-8">
        <Skeleton className="mb-6 h-96 w-full rounded-lg" />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (!venue) {
    return (
      <div className="container py-24 text-center">
        <Building2 className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
        <h2 className="mb-2 text-2xl font-bold">Venue not found</h2>
        <p className="mb-6 text-muted-foreground">
          The venue you're looking for doesn't exist or has been removed.
        </p>
        <Button onClick={() => navigate('/venues')}>Back to Venues</Button>
      </div>
    );
  }

  const calculatePrice = () => {
    if (!bookingData.startTime || !bookingData.endTime) return 0;
    const start = new Date(bookingData.startTime);
    const end = new Date(bookingData.endTime);
    const hours = Math.max(1, (end.getTime() - start.getTime()) / (1000 * 60 * 60));
    return Math.round(hours * venue.pricePerHour);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Image Gallery */}
      <section className="relative h-96 overflow-hidden bg-muted">
        {venue.images && venue.images.length > 0 ? (
          <img
            src={venue.images[0]}
            alt={venue.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Building2 className="h-24 w-24 text-muted-foreground" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container">
            <Badge className="mb-3">{venue.venueType.replace('_', ' ')}</Badge>
            <h1 className="mb-2 text-4xl font-bold text-white">{venue.name}</h1>
            <div className="flex items-center text-white/90">
              <MapPin className="mr-2 h-5 w-5" />
              {venue.address}, {venue.city}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>About This Venue</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {venue.description}
                  </p>
                </CardContent>
              </Card>

              {/* Key Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Key Features</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Capacity</div>
                      <div className="text-sm text-muted-foreground">
                        Up to {venue.capacity} guests
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <IndianRupee className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Pricing</div>
                      <div className="text-sm text-muted-foreground">
                        ₹{venue.pricePerHour.toLocaleString()}/hour
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Amenities */}
              <Card>
                <CardHeader>
                  <CardTitle>Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {venue.amenities.map((amenity) => {
                      const Icon = amenityIcons[amenity] || Check;
                      return (
                        <div key={amenity} className="flex items-center space-x-2">
                          <Icon className="h-5 w-5 text-primary" />
                          <span>{amenity.replace('_', ' ')}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Booking Card */}
            <div>
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Book This Venue</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="startTime">Start Date & Time</Label>
                    <Input
                      id="startTime"
                      type="datetime-local"
                      value={bookingData.startTime}
                      onChange={(e) =>
                        setBookingData({ ...bookingData, startTime: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endTime">End Date & Time</Label>
                    <Input
                      id="endTime"
                      type="datetime-local"
                      value={bookingData.endTime}
                      onChange={(e) =>
                        setBookingData({ ...bookingData, endTime: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="guestCount">Number of Guests</Label>
                    <Input
                      id="guestCount"
                      type="number"
                      placeholder={`Max ${venue.capacity}`}
                      value={bookingData.guestCount}
                      onChange={(e) =>
                        setBookingData({ ...bookingData, guestCount: e.target.value })
                      }
                    />
                  </div>

                  {bookingData.startTime && bookingData.endTime && (
                    <div className="rounded-lg bg-muted p-4">
                      <div className="mb-1 text-sm text-muted-foreground">
                        Estimated Total
                      </div>
                      <div className="text-2xl font-bold">
                        ₹{calculatePrice().toLocaleString()}
                      </div>
                    </div>
                  )}

                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleCheckAvailability}
                    disabled={
                      !bookingData.startTime ||
                      !bookingData.endTime ||
                      checkAvailability.isPending
                    }
                  >
                    <Calendar className="mr-2 h-5 w-5" />
                    {checkAvailability.isPending
                      ? 'Checking...'
                      : 'Check Availability'}
                  </Button>

                  <Button
                    className="w-full"
                    variant="outline"
                    size="lg"
                    onClick={() => setBookingDialogOpen(true)}
                    disabled={
                      !bookingData.startTime ||
                      !bookingData.endTime ||
                      !bookingData.guestCount
                    }
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Confirmation Dialog */}
      <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Booking</DialogTitle>
            <DialogDescription>
              Please review your booking details before confirming
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <div className="mb-1 text-sm font-medium">Venue</div>
              <div className="text-muted-foreground">{venue.name}</div>
            </div>
            <div>
              <div className="mb-1 text-sm font-medium">Date & Time</div>
              <div className="text-sm text-muted-foreground">
                {bookingData.startTime &&
                  format(new Date(bookingData.startTime), 'PPP p')}{' '}
                -{' '}
                {bookingData.endTime &&
                  format(new Date(bookingData.endTime), 'PPP p')}
              </div>
            </div>
            <div>
              <div className="mb-1 text-sm font-medium">Guests</div>
              <div className="text-muted-foreground">{bookingData.guestCount}</div>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <div className="mb-1 text-sm font-medium">Total Amount</div>
              <div className="text-2xl font-bold">
                ₹{calculatePrice().toLocaleString()}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setBookingDialogOpen(false)}
              disabled={createBooking.isPending}
            >
              Cancel
            </Button>
            <Button onClick={handleBooking} disabled={createBooking.isPending}>
              {createBooking.isPending ? 'Processing...' : 'Confirm & Pay'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

