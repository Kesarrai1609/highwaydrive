import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { CreditCard, Wallet, Building, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [seats, setSeats] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking'>('card');
  const [step, setStep] = useState<'details' | 'payment' | 'confirmation'>('details');

  const ride = {
    from: 'Mumbai',
    to: 'Pune',
    departureTime: '08:00 AM',
    pricePerSeat: 450,
    date: 'May 5, 2026'
  };

  const handleConfirmBooking = () => {
    setStep('confirmation');
  };

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-accent/5 to-primary/5 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-accent" />
          </div>
          <h2 className="mb-4">Booking Confirmed!</h2>
          <p className="text-muted-foreground mb-8">
            Your ride from {ride.from} to {ride.to} has been confirmed for {ride.date}
          </p>
          <div className="space-y-3">
            <Button className="w-full" onClick={() => navigate('/')}>
              Back to Home
            </Button>
            <Button variant="outline" className="w-full">
              View Booking Details
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {step === 'details' && (
              <>
                <Card>
                  <h3 className="mb-6">Passenger Details</h3>
                  <div className="space-y-4">
                    <Input label="Full Name" placeholder="John Doe" />
                    <Input label="Email" type="email" placeholder="john@example.com" />
                    <Input label="Phone Number" type="tel" placeholder="9876543210" />
                    <div>
                      <label className="block text-sm mb-2">Number of Seats</label>
                      <select
                        value={seats}
                        onChange={(e) => setSeats(parseInt(e.target.value))}
                        className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg"
                      >
                        <option value="1">1 seat</option>
                        <option value="2">2 seats</option>
                        <option value="3">3 seats</option>
                      </select>
                    </div>
                  </div>
                </Card>

                <Card>
                  <h3 className="mb-6">Additional Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm mb-2">Luggage</label>
                      <select className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg">
                        <option>Small bag</option>
                        <option>Medium suitcase</option>
                        <option>Large suitcase</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Special Requests (Optional)</label>
                      <textarea
                        className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg min-h-24"
                        placeholder="Any special requirements..."
                      />
                    </div>
                  </div>
                </Card>

                <Button className="w-full" size="lg" onClick={() => setStep('payment')}>
                  Continue to Payment
                </Button>
              </>
            )}

            {step === 'payment' && (
              <>
                <Card>
                  <h3 className="mb-6">Select Payment Method</h3>
                  <div className="space-y-3 mb-6">
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`w-full p-4 border-2 rounded-lg flex items-center gap-3 transition-all ${
                        paymentMethod === 'card'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <CreditCard className="w-5 h-5" />
                      <span>Credit / Debit Card</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('upi')}
                      className={`w-full p-4 border-2 rounded-lg flex items-center gap-3 transition-all ${
                        paymentMethod === 'upi'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <Wallet className="w-5 h-5" />
                      <span>UPI</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('netbanking')}
                      className={`w-full p-4 border-2 rounded-lg flex items-center gap-3 transition-all ${
                        paymentMethod === 'netbanking'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <Building className="w-5 h-5" />
                      <span>Net Banking</span>
                    </button>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <Input label="Card Number" placeholder="1234 5678 9012 3456" />
                      <div className="grid grid-cols-2 gap-4">
                        <Input label="Expiry Date" placeholder="MM/YY" />
                        <Input label="CVV" placeholder="123" />
                      </div>
                      <Input label="Cardholder Name" placeholder="John Doe" />
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <Input label="UPI ID" placeholder="yourname@upi" />
                  )}

                  {paymentMethod === 'netbanking' && (
                    <div>
                      <label className="block text-sm mb-2">Select Bank</label>
                      <select className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg">
                        <option>State Bank of India</option>
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                      </select>
                    </div>
                  )}
                </Card>

                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={() => setStep('details')}>
                    Back
                  </Button>
                  <Button className="flex-1" size="lg" onClick={handleConfirmBooking}>
                    Pay ₹{ride.pricePerSeat * seats}
                  </Button>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <h3 className="mb-6">Booking Summary</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">Route</div>
                  <div className="font-semibold">{ride.from} → {ride.to}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Date & Time</div>
                  <div className="font-semibold">{ride.date}, {ride.departureTime}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Seats</div>
                  <div className="font-semibold">{seats}</div>
                </div>

                <div className="pt-4 border-t border-border space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Seat price × {seats}</span>
                    <span>₹{ride.pricePerSeat * seats}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service fee</span>
                    <span>₹50</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-border">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold text-primary">
                      ₹{ride.pricePerSeat * seats + 50}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
