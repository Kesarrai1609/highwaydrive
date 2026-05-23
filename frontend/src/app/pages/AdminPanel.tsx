import { useState } from 'react';
import { Users, Car, DollarSign, Activity, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'overview' | 'drivers' | 'trips' | 'users'>('overview');

  const stats = {
    totalUsers: 1247,
    totalDrivers: 156,
    activeTrips: 45,
    revenue: 234500
  };

  const pendingDrivers = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      email: 'rajesh@example.com',
      phone: '9876543210',
      carType: 'Toyota Innova',
      carNumber: 'MH 02 AB 1234',
      status: 'pending'
    },
    {
      id: '2',
      name: 'Amit Sharma',
      email: 'amit@example.com',
      phone: '9876543211',
      carType: 'Honda City',
      carNumber: 'DL 05 CD 5678',
      status: 'pending'
    }
  ];

  const recentTrips = [
    {
      id: '1',
      driver: 'Rajesh Kumar',
      from: 'Mumbai',
      to: 'Pune',
      date: 'May 4, 2026',
      passengers: 3,
      revenue: 1350,
      status: 'completed'
    },
    {
      id: '2',
      driver: 'Priya Patel',
      from: 'Delhi',
      to: 'Jaipur',
      date: 'May 5, 2026',
      passengers: 2,
      revenue: 1200,
      status: 'ongoing'
    }
  ];

  const users = [
    {
      id: '1',
      name: 'Amit Kumar',
      email: 'amit@example.com',
      phone: '9876543212',
      totalBookings: 5,
      status: 'active'
    },
    {
      id: '2',
      name: 'Sneha Reddy',
      email: 'sneha@example.com',
      phone: '9876543213',
      totalBookings: 3,
      status: 'active'
    }
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1>Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage platform operations</p>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['overview', 'drivers', 'trips', 'users'].map((tab) => (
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
                  <div className="text-sm text-muted-foreground">Total Users</div>
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
                <div className="text-xs text-accent mt-1">+12% from last month</div>
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-muted-foreground">Active Drivers</div>
                  <Car className="w-5 h-5 text-accent" />
                </div>
                <div className="text-2xl font-bold">{stats.totalDrivers}</div>
                <div className="text-xs text-accent mt-1">+8% from last month</div>
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-muted-foreground">Active Trips</div>
                  <Activity className="w-5 h-5 text-primary" />
                </div>
                <div className="text-2xl font-bold">{stats.activeTrips}</div>
                <div className="text-xs text-muted-foreground mt-1">Right now</div>
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-muted-foreground">Total Revenue</div>
                  <DollarSign className="w-5 h-5 text-accent" />
                </div>
                <div className="text-2xl font-bold">₹{stats.revenue.toLocaleString()}</div>
                <div className="text-xs text-accent mt-1">+18% from last month</div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <h3 className="mb-6">Pending Driver Verification</h3>
                <div className="space-y-4">
                  {pendingDrivers.slice(0, 3).map((driver) => (
                    <div key={driver.id} className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="font-semibold">{driver.name}</div>
                          <div className="text-sm text-muted-foreground">{driver.email}</div>
                          <div className="text-sm text-muted-foreground">
                            {driver.carType} • {driver.carNumber}
                          </div>
                        </div>
                        <Badge variant="warning">Pending</Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <XCircle className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h3 className="mb-6">Recent Trips</h3>
                <div className="space-y-4">
                  {recentTrips.map((trip) => (
                    <div key={trip.id} className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold">{trip.from} → {trip.to}</div>
                          <div className="text-sm text-muted-foreground">
                            Driver: {trip.driver}
                          </div>
                          <div className="text-sm text-muted-foreground">{trip.date}</div>
                        </div>
                        <Badge variant={trip.status === 'completed' ? 'success' : 'default'}>
                          {trip.status}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {trip.passengers} passengers
                        </span>
                        <span className="font-semibold text-accent">₹{trip.revenue}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </>
        )}

        {activeTab === 'drivers' && (
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h3>Driver Management</h3>
              <Input placeholder="Search drivers..." className="max-w-xs" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm">Name</th>
                    <th className="px-4 py-3 text-left text-sm">Contact</th>
                    <th className="px-4 py-3 text-left text-sm">Vehicle</th>
                    <th className="px-4 py-3 text-left text-sm">Status</th>
                    <th className="px-4 py-3 text-left text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingDrivers.map((driver) => (
                    <tr key={driver.id} className="border-t border-border">
                      <td className="px-4 py-4">{driver.name}</td>
                      <td className="px-4 py-4">
                        <div className="text-sm">{driver.email}</div>
                        <div className="text-sm text-muted-foreground">{driver.phone}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm">{driver.carType}</div>
                        <div className="text-sm text-muted-foreground">{driver.carNumber}</div>
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant="warning">Pending</Badge>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">View</Button>
                          <Button size="sm">Verify</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'trips' && (
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h3>Trip Monitoring</h3>
              <div className="flex gap-2">
                <select className="px-3 py-2 bg-input-background border border-border rounded-lg text-sm">
                  <option>All Status</option>
                  <option>Ongoing</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm">Trip ID</th>
                    <th className="px-4 py-3 text-left text-sm">Route</th>
                    <th className="px-4 py-3 text-left text-sm">Driver</th>
                    <th className="px-4 py-3 text-left text-sm">Date</th>
                    <th className="px-4 py-3 text-left text-sm">Passengers</th>
                    <th className="px-4 py-3 text-left text-sm">Revenue</th>
                    <th className="px-4 py-3 text-left text-sm">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTrips.map((trip) => (
                    <tr key={trip.id} className="border-t border-border">
                      <td className="px-4 py-4 text-sm">#{trip.id}</td>
                      <td className="px-4 py-4">
                        <div className="text-sm">{trip.from} → {trip.to}</div>
                      </td>
                      <td className="px-4 py-4 text-sm">{trip.driver}</td>
                      <td className="px-4 py-4 text-sm">{trip.date}</td>
                      <td className="px-4 py-4 text-sm">{trip.passengers}</td>
                      <td className="px-4 py-4 text-sm font-semibold">₹{trip.revenue}</td>
                      <td className="px-4 py-4">
                        <Badge variant={trip.status === 'completed' ? 'success' : 'default'}>
                          {trip.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'users' && (
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h3>User Management</h3>
              <Input placeholder="Search users..." className="max-w-xs" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm">Name</th>
                    <th className="px-4 py-3 text-left text-sm">Contact</th>
                    <th className="px-4 py-3 text-left text-sm">Total Bookings</th>
                    <th className="px-4 py-3 text-left text-sm">Status</th>
                    <th className="px-4 py-3 text-left text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-t border-border">
                      <td className="px-4 py-4">{user.name}</td>
                      <td className="px-4 py-4">
                        <div className="text-sm">{user.email}</div>
                        <div className="text-sm text-muted-foreground">{user.phone}</div>
                      </td>
                      <td className="px-4 py-4 text-sm">{user.totalBookings}</td>
                      <td className="px-4 py-4">
                        <Badge variant="success">Active</Badge>
                      </td>
                      <td className="px-4 py-4">
                        <Button size="sm" variant="outline">View Details</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
