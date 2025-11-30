import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Search, Shield, Star, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ElephantMotif } from '@/components/ui/indian-border';
import { BrideGroomIllustration, MandapFrame, FloralBorder, DiyaIllustration, KalashIllustration } from '@/components/ui/wedding-illustrations';

export const Home = () => {
  const features = [
    {
      icon: Search,
      title: 'Easy Discovery',
      description: 'Browse through hundreds of verified venues with detailed information and photos',
    },
    {
      icon: Calendar,
      title: 'Instant Booking',
      description: 'Check availability in real-time and book your perfect venue in minutes',
    },
    {
      icon: Shield,
      title: 'Secure Payments',
      description: 'Safe and secure payment processing with multiple payment options',
    },
    {
      icon: Star,
      title: 'Quality Assured',
      description: 'All venues are verified and rated by our community of users',
    },
  ];

  const stats = [
    { value: '500+', label: 'Verified Venues' },
    { value: '10K+', label: 'Happy Customers' },
    { value: '25K+', label: 'Events Hosted' },
    { value: '4.9', label: 'Average Rating' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section - Royal Indian Wedding with Elegant Animations */}
      <section className="relative overflow-hidden bg-background py-16 sm:py-20 md:py-24">
        {/* Traditional Pattern Background */}
        <div className="absolute inset-0 bg-paisley-pattern" />
        
        {/* Decorative Corner Diyas - Glowing Animation */}
        <div className="absolute top-8 left-8 w-20 h-20 hidden md:block animate-royal-glow">
          <DiyaIllustration className="w-full h-full text-accent opacity-50" />
        </div>
        <div className="absolute top-8 right-8 w-20 h-20 hidden md:block animate-royal-glow [animation-delay:1s]">
          <DiyaIllustration className="w-full h-full text-accent opacity-50" />
        </div>
        <div className="absolute bottom-8 left-8 w-20 h-20 hidden md:block animate-royal-glow [animation-delay:2s]">
          <DiyaIllustration className="w-full h-full text-accent opacity-50" />
        </div>
        <div className="absolute bottom-8 right-8 w-20 h-20 hidden md:block animate-royal-glow [animation-delay:1.5s]">
          <DiyaIllustration className="w-full h-full text-accent opacity-50" />
        </div>
        
        {/* Floating Elephants - Side Decorations */}
        <div className="absolute top-1/4 left-4 w-32 h-32 hidden lg:block animate-royal-float [animation-delay:0.5s]">
          <ElephantMotif className="w-full h-full text-primary opacity-30" />
        </div>
        <div className="absolute top-1/4 right-4 w-32 h-32 hidden lg:block animate-royal-float [animation-delay:1.5s] transform scale-x-[-1]">
          <ElephantMotif className="w-full h-full text-primary opacity-30" />
        </div>
        
        {/* Bride & Groom - Subtle Float */}
        <div className="absolute bottom-1/4 left-16 w-40 h-40 hidden xl:block animate-royal-float [animation-delay:1s]">
          <BrideGroomIllustration className="w-full h-full text-accent opacity-35" />
        </div>
        <div className="absolute bottom-1/4 right-16 w-40 h-40 hidden xl:block animate-royal-float [animation-delay:2s] transform scale-x-[-1]">
          <BrideGroomIllustration className="w-full h-full text-accent opacity-35" />
        </div>
        
        <div className="container relative py-16 px-4 sm:py-20 md:py-28 lg:py-32">
          <div className="mx-auto max-w-4xl text-center animate-fade-in">
            <div className="mb-6 sm:mb-8 inline-flex items-center rounded-sm bg-card border-2 border-primary/20 shadow-md px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm animate-fade-in-scale">
              <Star className="mr-2 h-4 w-4 fill-accent text-accent animate-royal-glow" />
              <span className="font-semibold text-foreground">Trusted by 10,000+ customers</span>
            </div>
            
            <h1 className="mb-4 sm:mb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight animate-slide-up text-foreground">
              Find Your Perfect{' '}
              <span className="text-primary">
                Venue
              </span>
            </h1>
            
            <p className="mb-6 sm:mb-8 text-lg sm:text-xl md:text-2xl text-foreground/80 px-4 sm:px-0 leading-relaxed animate-slide-up" style={{animationDelay: '0.1s'}}>
              Discover and book stunning venues for weddings, conferences, and special events.
              <br className="hidden sm:block"/>
              <span className="text-base sm:text-lg text-muted-foreground">Simple, fast, and hassle-free.</span>
            </p>
            
            <div className="flex flex-col gap-3 sm:gap-4 px-4 sm:px-0 sm:flex-row sm:justify-center animate-slide-up" style={{animationDelay: '0.2s'}}>
              <Button size="lg" asChild className="group mobile-interactive h-12 sm:h-11 text-base font-semibold px-8 shadow-lg">
                <Link to="/venues">
                  Browse Venues
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="mobile-interactive h-12 sm:h-11 text-base font-semibold px-8 border-2">
                <Link to="/partner-with-us">List Your Venue</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/30 py-8 sm:py-10 md:py-12">
        <div className="container px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center p-3 sm:p-4 rounded-lg transition-smooth hover:bg-card animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="mt-1 sm:mt-2 text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Decorative Floral Divider */}
      <FloralBorder className="w-full h-16 text-accent opacity-20" />
      
      {/* Features Section */}
      <section className="relative py-16 sm:py-20 md:py-24">
        {/* Kalash decorations - Royal Gold with Float */}
        <div className="absolute top-10 left-10 w-24 h-28 hidden lg:block animate-royal-float [animation-delay:0.5s]">
          <KalashIllustration className="w-full h-full text-accent opacity-45" />
        </div>
        <div className="absolute top-10 right-10 w-24 h-28 hidden lg:block animate-royal-float [animation-delay:1.5s]">
          <KalashIllustration className="w-full h-full text-accent opacity-45" />
        </div>
        
        <div className="container px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3 sm:mb-4">
              Why Choose BookMyVenue?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground px-4 sm:px-0">
              We make venue booking simple, secure, and stress-free
            </p>
          </div>

          <div className="grid gap-6 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="relative bg-card rounded-sm border-2 border-border p-6 sm:p-8 hover:shadow-lg hover:border-primary/30 transition-all duration-300 animate-slide-up overflow-hidden"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  {/* Traditional Corner Decoration */}
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/10" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary/10" />
                  
                  <div className="mb-4 sm:mb-5 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-sm bg-primary/10 text-primary border border-primary/20">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </div>
                  <h3 className="mb-3 text-lg sm:text-xl font-bold text-foreground">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-border bg-muted/30 py-16 sm:py-20 md:py-24">
        <div className="container px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3 sm:mb-4 text-foreground">
              How It Works
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground px-4 sm:px-0">
              Book your perfect venue in three simple steps
            </p>
          </div>

          <div className="grid gap-8 sm:gap-10 md:gap-12 grid-cols-1 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Search & Filter',
                description: 'Browse venues by location, capacity, type, and amenities',
              },
              {
                step: '02',
                title: 'Check Availability',
                description: 'View real-time availability and compare pricing',
              },
              {
                step: '03',
                title: 'Book & Confirm',
                description: 'Complete your booking with secure payment',
              },
            ].map((item, index) => (
              <div key={item.step} className="relative p-6 sm:p-8 rounded-sm bg-card border-2 border-border animate-slide-up overflow-hidden" style={{animationDelay: `${index * 0.15}s`}}>
                {/* Traditional Decorative Corners */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-accent/20" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-accent/20" />
                
                <div className="mb-4 sm:mb-6 text-5xl sm:text-6xl font-bold text-primary/15" style={{fontFamily: 'serif'}}>
                  {item.step}
                </div>
                <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Decorative Floral Divider - Vibrant Gold with Shimmer */}
      <div className="relative overflow-hidden">
        <FloralBorder className="w-full h-16 text-accent opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent animate-royal-shimmer" />
      </div>
      
      {/* CTA Section - Royal Mandap Design */}
      <section className="relative py-24 sm:py-32 md:py-40 overflow-hidden bg-gradient-to-b from-background via-secondary to-background">
        {/* Large Mandap Frame as Main Structure */}
        <div className="absolute inset-0 flex items-center justify-center">
          <MandapFrame className="w-full max-w-6xl h-auto text-accent opacity-30 animate-royal-float" />
        </div>
        
        {/* Royal Pillars */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-24 h-96 hidden xl:block">
          <div className="w-full h-full border-l-4 border-r-4 border-accent/30 bg-gradient-to-r from-accent/5 to-transparent" />
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-96 hidden xl:block">
          <div className="w-full h-full border-l-4 border-r-4 border-accent/30 bg-gradient-to-l from-accent/5 to-transparent" />
        </div>
        
        {/* Floating Diyas Around */}
        <div className="absolute top-12 left-12 w-16 h-16 animate-royal-glow">
          <DiyaIllustration className="w-full h-full text-accent opacity-60" />
        </div>
        <div className="absolute top-12 right-12 w-16 h-16 animate-royal-glow [animation-delay:0.5s]">
          <DiyaIllustration className="w-full h-full text-accent opacity-60" />
        </div>
        <div className="absolute bottom-12 left-12 w-16 h-16 animate-royal-glow [animation-delay:1s]">
          <DiyaIllustration className="w-full h-full text-accent opacity-60" />
        </div>
        <div className="absolute bottom-12 right-12 w-16 h-16 animate-royal-glow [animation-delay:1.5s]">
          <DiyaIllustration className="w-full h-full text-accent opacity-60" />
        </div>
        
        <div className="container px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Royal Crown Icon */}
            <div className="mx-auto mb-8 inline-flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 backdrop-blur-sm border-4 border-accent/30 shadow-xl animate-fade-in-scale">
              <Users className="h-12 w-12 text-primary" />
            </div>
            
            <h2 className="mb-6 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-primary">
              Ready to Find Your Perfect Venue?
            </h2>
            
            <p className="mb-10 text-xl sm:text-2xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
              Join thousands of satisfied customers and book your next event today
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild className="mobile-interactive h-14 text-lg font-semibold px-10 shadow-xl border-2 border-accent/30">
                <Link to="/venues">
                  Browse Venues
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-2 border-primary hover:bg-primary/5 mobile-interactive h-14 text-lg font-semibold px-10">
                <Link to="/register">Create Account</Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Bottom Royal Border */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-accent to-transparent opacity-40" />
      </section>
    </div>
  );
};

