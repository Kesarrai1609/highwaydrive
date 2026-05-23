import { Link, useLocation } from 'react-router';
import { User, Car, Menu, X } from 'lucide-react';
import { Button } from './Button';
import { useState } from 'react';

export const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <Car className="w-6 h-6" />
            </div>
            <span className="text-xl font-semibold">HighwayTaxi</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/search"
              className={`${isActive('/search') ? 'text-primary' : 'text-muted-foreground'
                } hover:text-primary transition-colors`}
            >
              Find a Ride
            </Link>
            <Link
              to="/driver"
              className={`${isActive('/driver') ? 'text-primary' : 'text-muted-foreground'
                } hover:text-primary transition-colors`}
            >
              Publish a Ride
            </Link>
            <Link
              to="/auth"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              to="/search"
              className="block text-muted-foreground hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Find a Ride
            </Link>
            <Link
              to="/driver"
              className="block text-muted-foreground hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Publish a Ride
            </Link>
            <Button variant="outline" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <User className="w-4 h-4 mr-2" />
              Login
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
