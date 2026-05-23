import { useParams, useNavigate } from 'react-router';
import { Star, MapPin, Phone, Shield, Clock, Users, Car as CarIcon, MessageCircle } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';

export default function RideDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const ride = {
    id: '1',
    driverName: 'Rajesh Kumar',
    rating: 4.8,
    totalTrips: 127,
    carType: 'Toyota Innova',
    carNumber: 'MH 02 AB 1234',
    departureTime: '08:00 AM',
    arrivalTime: '11:30 AM',
    duration: '3h 30m',
    pricePerSeat: 450,
    availableSeats: 3,
    from: 'Mumbai',
    to: 'Pune',
    verified: true,
    amenities: ['AC', 'Music', 'Luggage Space'],
    pickupPoint: 'Dadar Station, Mumbai',
    dropPoint: 'Shivaji Nagar, Pune',
    reviews: [
      {
        id: '1',
        name: 'Priya S.',
        rating: 5,
        comment: 'Excellent ride! Very punctual and safe driver.',
        date: '2 days ago'
      },
      {
        id: '2',
        name: 'Arun M.',
        rating: 4,
        comment: 'Good experience. Car was clean and comfortable.',
        date: '1 week ago'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          ← Back to results
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center text-2xl">
                    {ride.driverName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2>{ride.driverName}</h2>
                      {ride.verified && <Badge variant="success">Verified</Badge>}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{ride.rating}</span>
                      </div>
                      <span>{ride.totalTrips} trips</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <CarIcon className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Vehicle</div>
                    <div>{ride.carType}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Car Number</div>
                    <div>{ride.carNumber}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {ride.amenities.map((amenity) => (
                  <Badge key={amenity}>{amenity}</Badge>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="mb-6">Trip Details</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-muted-foreground">Pickup</div>
                    <div className="font-semibold">{ride.pickupPoint}</div>
                    <div className="text-sm text-muted-foreground mt-1">{ride.departureTime}</div>
                  </div>
                </div>

                <div className="ml-5 border-l-2 border-dashed border-border h-8"></div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-muted-foreground">Drop-off</div>
                    <div className="font-semibold">{ride.dropPoint}</div>
                    <div className="text-sm text-muted-foreground mt-1">{ride.arrivalTime}</div>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>Total Duration: {ride.duration}</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Route Map</p>
                  <p className="text-sm text-muted-foreground">{ride.from} → {ride.to}</p>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="mb-6">Reviews ({ride.reviews.length})</h3>
              <div className="space-y-6">
                {ride.reviews.map((review) => (
                  <div key={review.id} className="pb-6 border-b border-border last:border-0 last:pb-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{review.name}</div>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < review.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-muted-foreground'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-primary">₹{ride.pricePerSeat}</span>
                  <span className="text-muted-foreground">per seat</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{ride.availableSeats} seats available</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Number of seats</label>
                  <select className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg">
                    {[...Array(ride.availableSeats)].map((_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1} {i === 0 ? 'seat' : 'seats'}
                      </option>
                    ))}
                  </select>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => navigate(`/book/${id}`)}
                >
                  Book Now
                </Button>

                <div className="text-center">
                  <p className="text-xs text-muted-foreground">
                    Free cancellation up to 24h before departure
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Shield className="w-4 h-4 text-accent" />
                  <span>Verified Driver</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-accent" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
