import { useState } from 'react';
import { Plus, Calendar, Users, DollarSign, Car, MapPin, Clock } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Badge } from '../components/Badge';

export default function DriverDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'trips' | 'bookings' | 'add'>('overview');

  const stats = {
    totalEarnings: 45600,
    completedTrips: 127,
    upcomingTrips: 5,
    avgRating: 4.8
  };

  const upcomingTrips = [
    {
      id: '1',
      from: 'Mumbai',
      to: 'Pune',
      date: 'May 5, 2026',
      time: '08:00 AM',
      bookedSeats: 2,
      totalSeats: 4,
      earnings: 900
    },
    {
      id: '2',
      from: 'Mumbai',
      to: 'Pune',
      date: 'May 6, 2026',
      time: '10:00 AM',
      bookedSeats: 3,
      totalSeats: 4,
      earnings: 1350
    }
  ];

  const bookingRequests = [
    {
      id: '1',
      passengerName: 'Amit Kumar',
      tripId: '1',
      seats: 2,
      amount: 900,
      status: 'pending'
    }
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1>Driver Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage your rides and earnings</p>
          </div>
          <Button className="mt-4 md:mt-0" onClick={() => setActiveTab('add')}>
            <Plus className="w-4 h-4 mr-2" />
            Publish New Ride
          </Button>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['overview', 'trips', 'bookings', 'add'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-muted-foreground">Total Earnings</div>
                  <DollarSign className="w-5 h-5 text-accent" />
                </div>
                <div className="text-2xl font-bold">₹{stats.totalEarnings.toLocaleString()}</div>
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-muted-foreground">Completed Trips</div>
                  <Car className="w-5 h-5 text-primary" />
                </div>
                <div className="text-2xl font-bold">{stats.completedTrips}</div>
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-muted-foreground">Upcoming Trips</div>
                  <Calendar className="w-5 h-5 text-accent" />
                </div>
                <div className="text-2xl font-bold">{stats.upcomingTrips}</div>
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                  <span className="text-yellow-400">★</span>
                </div>
                <div className="text-2xl font-bold">{stats.avgRating}</div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <h3 className="mb-6">Upcoming Trips</h3>
                <div className="space-y-4">
                  {upcomingTrips.slice(0, 3).map((trip) => (
                    <div key={trip.id} className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold">{trip.from} → {trip.to}</div>
                          <div className="text-sm text-muted-foreground">
                            {trip.date} at {trip.time}
                          </div>
                        </div>
                        <Badge variant="success">Active</Badge>
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{trip.bookedSeats}/{trip.totalSeats}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          <span>₹{trip.earnings}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h3 className="mb-6">Recent Booking Requests</h3>
                <div className="space-y-4">
                  {bookingRequests.map((request) => (
                    <div key={request.id} className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="font-semibold">{request.passengerName}</div>
                          <div className="text-sm text-muted-foreground">
                            {request.seats} seats • ₹{request.amount}
                          </div>
                        </div>
                        <Badge variant="warning">Pending</Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">Accept</Button>
                        <Button size="sm" variant="outline" className="flex-1">Decline</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </>
        )}

        {activeTab === 'trips' && (
          <Card>
            <h3 className="mb-6">All Trips</h3>
            <div className="space-y-4">
              {upcomingTrips.map((trip) => (
                <div key={trip.id} className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="font-semibold mb-1">{trip.from} → {trip.to}</div>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{trip.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{trip.time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{trip.bookedSeats}/{trip.totalSeats} seats</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="font-bold text-accent">₹{trip.earnings}</div>
                        <div className="text-xs text-muted-foreground">earnings</div>
                      </div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'bookings' && (
          <Card>
            <h3 className="mb-6">Booking Requests</h3>
            <div className="space-y-4">
              {bookingRequests.map((request) => (
                <div key={request.id} className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="font-semibold mb-1">{request.passengerName}</div>
                      <div className="text-sm text-muted-foreground">
                        Trip ID: #{request.tripId} • {request.seats} seats • ₹{request.amount}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm">Accept</Button>
                      <Button size="sm" variant="outline">Decline</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'add' && (
          <Card>
            <h3 className="mb-6">Publish New Ride</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="From (City)" placeholder="Mumbai" />
                <Input label="To (City)" placeholder="Pune" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Date" type="date" />
                <Input label="Departure Time" type="time" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Pickup Point" placeholder="Dadar Station" />
                <Input label="Drop Point" placeholder="Shivaji Nagar" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Input label="Price per Seat (₹)" type="number" placeholder="450" />
                <Input label="Available Seats" type="number" placeholder="4" />
                <Input label="Car Type" placeholder="Toyota Innova" />
              </div>

              <div>
                <label className="block text-sm mb-2">Amenities</label>
                <div className="flex flex-wrap gap-3">
                  {['AC', 'Music', 'Luggage Space', 'WiFi'].map((amenity) => (
                    <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary" />
                      <span className="text-sm">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">Additional Notes (Optional)</label>
                <textarea
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg min-h-24"
                  placeholder="Any additional information for passengers..."
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Publish Ride
              </Button>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}
