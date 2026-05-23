import { Link } from 'react-router';
import { Star, Users, Car as CarIcon } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';

interface RideCardProps {
  id: string;
  driverName: string;
  rating: number;
  carType: string;
  departureTime: string;
  pricePerSeat: number;
  availableSeats: number;
  from: string;
  to: string;
  verified?: boolean;
}

export const RideCard = ({
  id,
  driverName,
  rating,
  carType,
  departureTime,
  pricePerSeat,
  availableSeats,
  from,
  to,
  verified = false
}: RideCardProps) => {
  return (
    <Link to={`/ride/${id}`}>
      <Card hover className="cursor-pointer">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
              <span className="text-lg">{driverName.charAt(0)}</span>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{driverName}</h3>
                {verified && <Badge variant="success">Verified</Badge>}
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{rating.toFixed(1)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CarIcon className="w-4 h-4" />
            <span>{carType}</span>
          </div>

          <div className="text-center md:text-left">
            <div className="text-sm text-muted-foreground">{departureTime}</div>
            <div className="font-semibold">{from} → {to}</div>
          </div>

          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{availableSeats} seats</span>
          </div>

          <div className="text-right">
            <div className="text-2xl font-bold text-primary">₹{pricePerSeat}</div>
            <div className="text-xs text-muted-foreground">per seat</div>
          </div>
        </div>
      </Card>
    </Link>
  );
};
