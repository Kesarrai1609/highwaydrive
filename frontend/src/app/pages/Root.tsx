import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import backgroundImage from '../../images/Gemini_Generated_Image_no9yu8no9yu8no9y.png';

export default function Root() {
  return (
    <div 
      className="min-h-screen flex flex-col bg-cover bg-center bg-fixed bg-no-repeat"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <Navbar />
      <main className="flex-1 bg-background/40 backdrop-blur-sm">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
