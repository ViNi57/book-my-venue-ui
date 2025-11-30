import { Link, useNavigate } from 'react-router-dom';
import { Building2, Menu, Moon, Sun, User, LogOut, Calendar, Search, Store, Shield } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useLogout } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useState, useEffect } from 'react';

export const Header = () => {
  const { user, isAuthenticated } = useAuthStore();
  const { mutate: logout } = useLogout();
  const navigate = useNavigate();
  
  // Initialize theme from localStorage or system preference
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // Check localStorage first
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    
    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  // Initialize dark mode on mount
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const getInitials = (firstName?: string, lastName?: string) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  const hasRole = (role: string) => {
    return user?.roles.includes(role as any);
  };

  const isVenueOwner = hasRole('ROLE_VENUE_OWNER');
  const isAdmin = hasRole('ROLE_ADMIN');
  const isModerator = hasRole('ROLE_MODERATOR');

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-accent/20 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 safe-top transition-smooth shadow-md">
      {/* Royal Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
      
      <div className="container flex h-16 sm:h-18 items-center justify-between px-4 sm:px-6 relative">
        {/* Logo - Royal Design */}
        <Link to="/" className="flex items-center space-x-3 mobile-interactive transition-smooth group">
          <div className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 shadow-lg group-hover:shadow-xl transition-all border-2 border-accent/30">
            <Building2 className="h-6 w-6 sm:h-7 sm:w-7 text-primary-foreground" />
            {/* Royal Corner Accents */}
            <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-accent" />
            <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-accent" />
            <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-accent" />
            <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-accent" />
          </div>
          <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            BookMyVenue
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-2">
          <Button variant="ghost" asChild className="font-medium mobile-interactive">
            <Link to="/venues">
              <Search className="mr-2 h-4 w-4" />
              Venues
            </Link>
          </Button>
          
          {!isAuthenticated && (
            <Button variant="ghost" asChild className="font-medium mobile-interactive">
              <Link to="/partner-with-us">
                <Store className="mr-2 h-4 w-4" />
                List Your Venue
              </Link>
            </Button>
          )}
          
          {isAuthenticated && (
            <Button variant="ghost" asChild className="font-medium mobile-interactive">
              <Link to="/my-bookings">
                <Calendar className="mr-2 h-4 w-4" />
                My Bookings
              </Link>
            </Button>
          )}
          
          {isVenueOwner && (
            <Button variant="ghost" asChild className="font-medium mobile-interactive text-primary">
              <Link to="/my-venues">
                <Store className="mr-2 h-4 w-4" />
                My Venues
              </Link>
            </Button>
          )}
          
          {(isAdmin || isModerator) && (
            <Button variant="ghost" asChild className="font-medium mobile-interactive text-accent">
              <Link to="/admin">
                <Shield className="mr-2 h-4 w-4" />
                Admin
              </Link>
            </Button>
          )}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full mobile-interactive h-10 w-10 sm:h-11 sm:w-11"
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4 sm:h-5 sm:w-5" />
            ) : (
              <Sun className="h-4 w-4 sm:h-5 sm:w-5" />
            )}
          </Button>

          {isAuthenticated ? (
            <>
              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-full mobile-interactive">
                    <Avatar className="h-10 w-10 sm:h-11 sm:w-11">
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm sm:text-base font-semibold">
                        {getInitials(user?.firstName, user?.lastName)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 sm:w-64 mr-2" align="end" sideOffset={8}>
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1 py-2">
                      <p className="text-sm sm:text-base font-semibold leading-none">
                        {user?.firstName} {user?.lastName}
                      </p>
                      <p className="text-xs sm:text-sm leading-none text-muted-foreground truncate">
                        {user?.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/profile')} className="py-3 cursor-pointer">
                    <User className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm sm:text-base">Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/my-bookings')} className="py-3 cursor-pointer">
                    <Calendar className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm sm:text-base">My Bookings</span>
                  </DropdownMenuItem>
                  
                  {isVenueOwner && (
                    <DropdownMenuItem onClick={() => navigate('/my-venues')} className="py-3 cursor-pointer text-primary">
                      <Store className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                      <span className="text-sm sm:text-base">My Venues</span>
                    </DropdownMenuItem>
                  )}
                  
                  {(isAdmin || isModerator) && (
                    <DropdownMenuItem onClick={() => navigate('/admin')} className="py-3 cursor-pointer text-accent">
                      <Shield className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                      <span className="text-sm sm:text-base">Admin Dashboard</span>
                    </DropdownMenuItem>
                  )}
                  
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive py-3 cursor-pointer">
                    <LogOut className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm sm:text-base">Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu */}
              <div className="md:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 mobile-interactive">
                      <Menu className="h-5 w-5" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 mr-2" sideOffset={8}>
                    <DropdownMenuItem onClick={() => navigate('/venues')} className="py-3 cursor-pointer">
                      <Search className="mr-3 h-5 w-5" />
                      <span className="text-base">Venues</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/my-bookings')} className="py-3 cursor-pointer">
                      <Calendar className="mr-3 h-5 w-5" />
                      <span className="text-base">My Bookings</span>
                    </DropdownMenuItem>
                    
                    {isVenueOwner && (
                      <DropdownMenuItem onClick={() => navigate('/my-venues')} className="py-3 cursor-pointer">
                        <Store className="mr-3 h-5 w-5" />
                        <span className="text-base">My Venues</span>
                      </DropdownMenuItem>
                    )}
                    
                    {(isAdmin || isModerator) && (
                      <DropdownMenuItem onClick={() => navigate('/admin')} className="py-3 cursor-pointer">
                        <Shield className="mr-3 h-5 w-5" />
                        <span className="text-base">Admin Dashboard</span>
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <Button variant="ghost" asChild className="hidden sm:inline-flex mobile-interactive">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild className="mobile-interactive text-sm sm:text-base px-3 sm:px-4 h-9 sm:h-10">
                <Link to="/register">Get Started</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

