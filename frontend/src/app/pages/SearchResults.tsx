import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Filter, X, SlidersHorizontal } from 'lucide-react';
import { RideCard } from '../components/RideCard';
import { SearchBar } from '../components/SearchBar';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

const mockRides = [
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
    from: 'Mumbai',
    to: 'Pune',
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
    from: 'Mumbai',
    to: 'Pune',
    verified: false
  },
  {
    id: '4',
    driverName: 'Suresh Reddy',
    rating: 4.6,
    carType: 'Hyundai Creta',
    departureTime: '04:30 PM',
    pricePerSeat: 500,
    availableSeats: 2,
    from: 'Mumbai',
    to: 'Pune',
    verified: true
  }
];

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [timeFilter, setTimeFilter] = useState<string[]>([]);
  const [seatsFilter, setSeatsFilter] = useState(1);

  const from = searchParams.get('from') || 'Mumbai';
  const to = searchParams.get('to') || 'Pune';
  const date = searchParams.get('date') || 'Today';

  const timeSlots = ['Morning (6AM-12PM)', 'Afternoon (12PM-6PM)', 'Evening (6PM-12AM)'];

  return (
    <div className="min-h-screen bg-transparent">
      <div className="bg-gradient-to-br from-primary/5 to-accent/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchBar />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2>{from} → {to}</h2>
            <p className="text-muted-foreground">{mockRides.length} rides available</p>
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3>Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="mb-3">Price Range</h4>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>₹0</span>
                      <span>₹{priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="mb-3">Departure Time</h4>
                  <div className="space-y-2">
                    {timeSlots.map((slot) => (
                      <label key={slot} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={timeFilter.includes(slot)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setTimeFilter([...timeFilter, slot]);
                            } else {
                              setTimeFilter(timeFilter.filter((s) => s !== slot));
                            }
                          }}
                          className="w-4 h-4 text-primary"
                        />
                        <span className="text-sm">{slot}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-3">Minimum Seats</h4>
                  <select
                    value={seatsFilter}
                    onChange={(e) => setSeatsFilter(parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-input-background border border-border rounded-lg"
                  >
                    <option value="1">1 seat</option>
                    <option value="2">2 seats</option>
                    <option value="3">3 seats</option>
                    <option value="4">4 seats</option>
                  </select>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setPriceRange([0, 1000]);
                    setTimeFilter([]);
                    setSeatsFilter(1);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <div className="space-y-4">
              {mockRides.length > 0 ? (
                mockRides.map((ride) => (
                  <RideCard key={ride.id} {...ride} />
                ))
              ) : (
                <Card className="text-center py-16">
                  <div className="text-6xl mb-4">🚗</div>
                  <h3 className="mb-2">No rides found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your filters or search for a different route
                  </p>
                  <Button variant="outline">Clear Filters</Button>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
