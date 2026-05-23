import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Phone } from 'lucide-react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');

  const handleSendOTP = () => {
    if (phone.length === 10) {
      setStep('otp');
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background/50 to-accent/5 p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="w-8 h-8" />
          </div>
          <h2>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-muted-foreground mt-2">
            {step === 'phone'
              ? 'Enter your phone number to continue'
              : 'Enter the OTP sent to your phone'
            }
          </p>
        </div>

        {step === 'phone' ? (
          <div className="space-y-4">
            {mode === 'signup' && (
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            )}
            <Input
              label="Phone Number"
              type="tel"
              placeholder="9876543210"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            />
            <Button
              onClick={handleSendOTP}
              className="w-full"
              disabled={phone.length !== 10 || (mode === 'signup' && !name)}
            >
              Send OTP
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <Input
                label="Enter OTP"
                type="text"
                placeholder="000000"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                className="text-center text-2xl tracking-widest"
              />
              <button
                onClick={() => setStep('phone')}
                className="text-sm text-primary hover:underline mt-2"
              >
                Change phone number
              </button>
            </div>
            <Button
              onClick={handleVerifyOTP}
              className="w-full"
              disabled={otp.length !== 6}
            >
              Verify & Continue
            </Button>
            <button
              onClick={handleSendOTP}
              className="w-full text-sm text-muted-foreground hover:text-primary"
            >
              Resend OTP
            </button>
          </div>
        )}

        <div className="mt-6 text-center">
          <button
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="text-sm text-muted-foreground"
          >
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <span className="text-primary hover:underline">
              {mode === 'login' ? 'Sign up' : 'Login'}
            </span>
          </button>
        </div>
      </Card>
    </div>
  );
}
