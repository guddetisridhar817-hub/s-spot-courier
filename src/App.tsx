import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {AuthProvider} from '@/src/context/AuthContext';
import {LanguageProvider} from '@/src/context/LanguageContext';
import ErrorBoundary from '@/src/components/ErrorBoundary';
import {InstallBottomBanner, OfflineIndicator} from '@/src/components/Chrome';
import Home from '@/src/pages/Home';
import Track from '@/src/pages/Track';
import JoinRider from '@/src/pages/JoinRider';
import RiderPortal from '@/src/pages/RiderPortal';
import AdminLogin from '@/src/pages/AdminLogin';
import Admin from '@/src/pages/Admin';
import RideGoPortal from '@/src/pages/RideGoPortal';
import OwnerDriverPortal from '@/src/pages/OwnerDriverPortal';
import QuickPortal from '@/src/pages/QuickPortal';

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <BrowserRouter>
            <OfflineIndicator />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/track" element={<Track />} />
              <Route path="/join-rider" element={<JoinRider />} />
              <Route path="/rider" element={<RiderPortal />} />
              <Route path="/driver-portal" element={<OwnerDriverPortal />} />
              <Route path="/ridego-portal" element={<RideGoPortal />} />
              <Route path="/quick-portal" element={<QuickPortal />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<Home />} />
            </Routes>
            <InstallBottomBanner />
          </BrowserRouter>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
