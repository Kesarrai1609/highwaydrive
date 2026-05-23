import { createBrowserRouter } from 'react-router';
import Root from './pages/Root';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import SearchResults from './pages/SearchResults';
import RideDetails from './pages/RideDetails';
import Booking from './pages/Booking';
import DriverDashboard from './pages/DriverDashboard';
import AdminPanel from './pages/AdminPanel';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Landing },
      { path: 'auth', Component: Auth },
      { path: 'search', Component: SearchResults },
      { path: 'ride/:id', Component: RideDetails },
      { path: 'book/:id', Component: Booking },
      { path: 'driver', Component: DriverDashboard },
      { path: 'admin', Component: AdminPanel },
      { path: '*', Component: NotFound }
    ]
  }
]);
