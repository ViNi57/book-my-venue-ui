import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Users, IndianRupee, Filter, Building2 } from 'lucide-react';
import { useVenues } from '@/hooks/useVenues';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { VenueType, type VenueFilters } from '@/types';

export const Venues = () => {
  const [filters, setFilters] = useState<VenueFilters>({});
  const [searchTerm, setSearchTerm] = useState('');
  
  const { data: venues, isLoading } = useVenues(filters);

  const filteredVenues = venues?.filter((venue) =>
    venue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    venue.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero/Search Section */}
      <section className="border-b bg-muted/30 py-12">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h1 className="mb-4 text-3xl font-bold md:text-4xl">Discover Perfect Venues</h1>
            <p className="mb-8 text-muted-foreground">
              Find the ideal space for your special event from our curated collection
            </p>
            
            {/* Search Bar */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search by name or city..."
                  className="pl-10 h-12"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button size="lg" className="h-12">
                <Search className="mr-2 h-5 w-5" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="py-8">
        <div className="container">
          <div className="grid gap-6 lg:grid-cols-4">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <Card>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="mb-3 flex items-center text-lg font-semibold">
                      <Filter className="mr-2 h-5 w-5" />
                      Filters
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Venue Type</label>
                    <Select
                      value={filters.venueType}
                      onValueChange={(value) =>
                        setFilters({ ...filters, venueType: value as VenueType })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All Types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value={VenueType.MARRIAGE_HALL}>Marriage Hall</SelectItem>
                        <SelectItem value={VenueType.CONFERENCE_ROOM}>Conference Room</SelectItem>
                        <SelectItem value={VenueType.BANQUET_HALL}>Banquet Hall</SelectItem>
                        <SelectItem value={VenueType.PARTY_HALL}>Party Hall</SelectItem>
                        <SelectItem value={VenueType.OUTDOOR_VENUE}>Outdoor Venue</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">City</label>
                    <Input
                      placeholder="Enter city"
                      value={filters.city || ''}
                      onChange={(e) =>
                        setFilters({ ...filters, city: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Min Capacity</label>
                    <Input
                      type="number"
                      placeholder="e.g., 100"
                      value={filters.minCapacity || ''}
                      onChange={(e) =>
                        setFilters({ ...filters, minCapacity: parseInt(e.target.value) })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Max Price/Hour</label>
                    <Input
                      type="number"
                      placeholder="e.g., 10000"
                      value={filters.maxPrice || ''}
                      onChange={(e) =>
                        setFilters({ ...filters, maxPrice: parseInt(e.target.value) })
                      }
                    />
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setFilters({});
                      setSearchTerm('');
                    }}
                  >
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            </aside>

            {/* Venues Grid */}
            <div className="lg:col-span-3">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  {filteredVenues?.length || 0} venues found
                </p>
              </div>

              {isLoading ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i}>
                      <Skeleton className="h-48 w-full rounded-t-lg" />
                      <CardContent className="p-4 space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-4 w-full" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredVenues && filteredVenues.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredVenues.map((venue) => (
                    <Link key={venue.id} to={`/venues/${venue.id}`}>
                      <Card className="group h-full overflow-hidden transition-all hover:shadow-lg">
                        <div className="relative h-48 overflow-hidden bg-muted">
                          {venue.images && venue.images.length > 0 ? (
                            <img
                              src={venue.images[0]}
                              alt={venue.name}
                              className="h-full w-full object-cover transition-transform group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              <Building2 className="h-16 w-16 text-muted-foreground" />
                            </div>
                          )}
                          <div className="absolute top-3 right-3">
                            <Badge className="bg-background/90 text-foreground backdrop-blur-sm">
                              {venue.venueType.replace('_', ' ')}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="mb-2 font-semibold line-clamp-1 group-hover:text-primary transition-colors">
                            {venue.name}
                          </h3>
                          <div className="mb-2 flex items-center text-sm text-muted-foreground">
                            <MapPin className="mr-1 h-4 w-4" />
                            {venue.city}
                          </div>
                          <div className="mb-3 flex items-center text-sm text-muted-foreground">
                            <Users className="mr-1 h-4 w-4" />
                            Capacity: {venue.capacity}
                          </div>
                          <div className="flex items-baseline gap-1 text-xl font-bold">
                            <IndianRupee className="h-5 w-5" />
                            {venue.pricePerHour.toLocaleString()}
                            <span className="text-sm font-normal text-muted-foreground">/hour</span>
                          </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                          <Button className="w-full group-hover:bg-primary/90" size="sm">
                            View Details
                          </Button>
                        </CardFooter>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <Card className="p-12 text-center">
                  <Building2 className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                  <h3 className="mb-2 text-lg font-semibold">No venues found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your filters or search criteria
                  </p>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

