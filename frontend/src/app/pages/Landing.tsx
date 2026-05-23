import { Link } from 'react-router';
import { Shield, Clock, DollarSign, MapPin, Users, CheckCircle2 } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { RideCard } from '../components/RideCard';
import { Button } from '../components/Button';

const featuredRides = [
  {
    id: '1',
    driverName: 'Rajesh Kumar',
    rating: 4.8,
    carType: 'Toyota Innova',
    departureTime: '08:00 AM',
    pricePerSeat: 450,
    availableSeats: 3,
    from: 'Mumbai',
    to: 'Pune',
    verified: true
  },
  {
    id: '2',
    driverName: 'Amit Sharma',
    rating: 4.9,
    carType: 'Honda City',
    departureTime: '10:30 AM',
    pricePerSeat: 600,
    availableSeats: 2,
    from: 'Delhi',
    to: 'Jaipur',
    verified: true
  },
  {
    id: '3',
    driverName: 'Priya Patel',
    rating: 4.7,
    carType: 'Maruti Ertiga',
    departureTime: '02:00 PM',
    pricePerSeat: 350,
    availableSeats: 4,
    from: 'Bangalore',
    to: 'Chennai',
    verified: false
  }
];

const popularRoutes = [
  { from: 'Mumbai', to: 'Pune', rides: 45 },
  { from: 'Delhi', to: 'Jaipur', rides: 38 },
  { from: 'Bangalore', to: 'Chennai', rides: 32 },
  { from: 'Ahmedabad', to: 'Surat', rides: 28 }
];

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-gradient-to-br from-primary/5 via-background/50 to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              Travel Smart on Highways
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with verified drivers for safe, affordable intercity travel on expressways
            </p>
          </div>

          <SearchBar className="max-w-5xl mx-auto" />

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground mb-4">Popular routes today</p>
            <div className="flex flex-wrap justify-center gap-3">
              {popularRoutes.map((route) => (
                <Link
                  key={`${route.from}-${route.to}`}
                  to={`/search?from=${route.from}&to=${route.to}`}
                  className="px-4 py-2 bg-card border border-border rounded-full text-sm hover:border-primary hover:text-primary transition-colors"
                >
                  {route.from} → {route.to} ({route.rides})
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8 text-accent" />
            </div>
            <h3 className="mb-2">Save Money</h3>
            <p className="text-muted-foreground">
              Up to 60% cheaper than private cabs
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="mb-2">Verified Drivers</h3>
            <p className="text-muted-foreground">
              All drivers undergo thorough verification
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-accent" />
            </div>
            <h3 className="mb-2">Fast & Reliable</h3>
            <p className="text-muted-foreground">
              Direct highway routes, minimal stops
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="mb-2">Search Your Route</h3>
                  <p className="text-muted-foreground">
                    Enter your departure and destination cities
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="mb-2">Choose Your Ride</h3>
                  <p className="text-muted-foreground">
                    Compare prices, timings, and driver ratings
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="mb-2">Book & Travel</h3>
                  <p className="text-muted-foreground">
                    Secure payment and enjoy your journey
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2>Featured Rides</h2>
            <Link to="/search">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {featuredRides.map((ride) => (
              <RideCard key={ride.id} {...ride} />
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-white mb-4">Are You a Driver?</h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Earn money on your regular highway commutes. Share your ride and reduce travel costs.
          </p>
          <Link to="/driver">
            <Button variant="secondary" size="lg">
              Publish Your Ride
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
