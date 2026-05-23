import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MapPin, Calendar, Search } from 'lucide-react';
import { Button } from './Button';

export const SearchBar = ({ className = '' }: { className?: string }) => {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = () => {
    if (from && to) {
      navigate(`/search?from=${from}&to=${to}&date=${date}`);
    }
  };

  return (
    <div className={`bg-card border border-border rounded-2xl shadow-lg p-4 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="From (City)"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="To (City)"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <Button onClick={handleSearch} size="lg" className="w-full">
          <Search className="w-5 h-5 mr-2" />
          Search Rides
        </Button>
      </div>
    </div>
  );
};
