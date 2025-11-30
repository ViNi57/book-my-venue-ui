import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  Building2, Mail, Phone, User, MapPin, FileText, 
  CheckCircle2, Store, TrendingUp, Users, Shield, Send 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { partnershipService } from '@/api/partnership.service';
import { extractErrorMessage } from '@/lib/error-handler';

const partnershipSchema = z.object({
  businessName: z.string().min(2, 'Business name is required').max(200),
  ownerName: z.string().min(2, 'Owner name is required').max(100),
  email: z.string().email('Valid email is required'),
  phoneNumber: z.string().regex(/^\+?[1-9]\d{9,14}$/, 'Valid phone number is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  venueTypes: z.string().min(5, 'Please describe your venue types'),
  numberOfVenues: z.string().min(1, 'Number of venues is required'),
  message: z.string().min(20, 'Please provide more details (minimum 20 characters)').max(1000),
});

type PartnershipForm = z.infer<typeof partnershipSchema>;

export const PartnerWithUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PartnershipForm>({
    resolver: zodResolver(partnershipSchema),
  });

  const onSubmit = async (data: PartnershipForm) => {
    setIsSubmitting(true);
    
    try {
      await partnershipService.submitRequest(data);
      setIsSubmitted(true);
      toast.success('Partnership request submitted successfully!');
      reset();
    } catch (error: any) {
      const errorMessage = extractErrorMessage(error);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Increase Revenue',
      description: 'Reach thousands of customers actively looking for venues',
    },
    {
      icon: Users,
      title: 'Manage Bookings',
      description: 'Easy-to-use dashboard to manage all your bookings',
    },
    {
      icon: Shield,
      title: 'Secure Payments',
      description: 'Safe and timely payment settlements',
    },
  ];

  const stats = [
    { value: '500+', label: 'Partner Venues' },
    { value: '10K+', label: 'Monthly Bookings' },
    { value: '₹50L+', label: 'Revenue Generated' },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-12 pb-8 space-y-6">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
              <p className="text-muted-foreground">
                We've received your partnership request. Our team will review it and get back to you within 2-3 business days.
              </p>
            </div>
            <div className="pt-4 space-y-3">
              <Button asChild className="w-full">
                <Link to="/">Back to Home</Link>
              </Button>
              <Button variant="outline" onClick={() => setIsSubmitted(false)} className="w-full">
                Submit Another Request
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-br from-primary/5 via-accent/5 to-background py-16 md:py-24">
        <div className="container max-w-6xl">
          <div className="text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center rounded-full bg-primary/10 backdrop-blur-sm px-6 py-2 mb-4">
              <Store className="h-5 w-5 mr-2 text-primary" />
              <span className="font-semibold text-primary">Partnership Program</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Partner with BookMyVenue
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Join India's leading venue booking platform and grow your business with thousands of customers
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-1">
                  <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container max-w-6xl py-12 md:py-16">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Benefits Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Why Partner With Us?</h2>
              <p className="text-muted-foreground mb-6">
                Grow your venue business with our comprehensive platform and reach customers across India.
              </p>
            </div>

            {benefits.map((benefit, index) => (
              <Card key={index} className="border-2">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="bg-primary text-primary-foreground border-0">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Need Help?</h3>
                <p className="text-sm text-primary-foreground/90 mb-4">
                  Our partnership team is here to answer your questions.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>partners@bookmyvenue.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>+91 1800-XXX-XXXX</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Partnership Form */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Submit Partnership Request</CardTitle>
                <CardDescription>
                  Fill out the form below and our team will contact you within 2-3 business days
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Business Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Business Information</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="businessName">Business/Venue Name *</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="businessName"
                          placeholder="ABC Convention Center"
                          className="pl-10"
                          {...register('businessName')}
                        />
                      </div>
                      {errors.businessName && (
                        <p className="text-xs text-destructive">{errors.businessName.message}</p>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="venueTypes">Types of Venues *</Label>
                        <Input
                          id="venueTypes"
                          placeholder="Marriage Hall, Banquet, etc."
                          {...register('venueTypes')}
                        />
                        {errors.venueTypes && (
                          <p className="text-xs text-destructive">{errors.venueTypes.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="numberOfVenues">Number of Venues *</Label>
                        <Input
                          id="numberOfVenues"
                          placeholder="e.g., 3"
                          {...register('numberOfVenues')}
                        />
                        {errors.numberOfVenues && (
                          <p className="text-xs text-destructive">{errors.numberOfVenues.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Contact Information</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="ownerName">Owner/Manager Name *</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="ownerName"
                          placeholder="John Doe"
                          className="pl-10"
                          {...register('ownerName')}
                        />
                      </div>
                      {errors.ownerName && (
                        <p className="text-xs text-destructive">{errors.ownerName.message}</p>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            className="pl-10"
                            {...register('email')}
                          />
                        </div>
                        {errors.email && (
                          <p className="text-xs text-destructive">{errors.email.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phoneNumber">Phone Number *</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="phoneNumber"
                            placeholder="+919876543210"
                            className="pl-10"
                            {...register('phoneNumber')}
                          />
                        </div>
                        {errors.phoneNumber && (
                          <p className="text-xs text-destructive">{errors.phoneNumber.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="city"
                            placeholder="Mumbai"
                            className="pl-10"
                            {...register('city')}
                          />
                        </div>
                        {errors.city && (
                          <p className="text-xs text-destructive">{errors.city.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          placeholder="Maharashtra"
                          {...register('state')}
                        />
                        {errors.state && (
                          <p className="text-xs text-destructive">{errors.state.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Additional Details */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Additional Details</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Tell us about your business *</Label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Textarea
                          id="message"
                          placeholder="Describe your venues, facilities, target audience, and why you want to partner with us..."
                          className="pl-10 min-h-[120px]"
                          {...register('message')}
                        />
                      </div>
                      {errors.message && (
                        <p className="text-xs text-destructive">{errors.message.message}</p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        Minimum 20 characters. Include details about your venues, amenities, and target market.
                      </p>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group"
                    size="lg"
                  >
                    {isSubmitting ? (
                      'Submitting Request...'
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        Submit Partnership Request
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you agree to our terms and conditions. Our team will review your application and contact you within 2-3 business days.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

