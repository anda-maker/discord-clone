
import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import AuthPage from './pages/AuthPage';
import MainApp from './pages/MainApp';
import LandingPage from './pages/LandingPage';
import LoadingScreen from './components/ui/LoadingScreen';
import DemoPage from './pages/DemoPage';

export default function App() {
  const { user, loading, loadSession } = useAuthStore();
  const location = useLocation();
  const isDemo = location.pathname === '/demo';

  useEffect(() => {
    if (!isDemo) loadSession();
  }, [isDemo]);

  if (isDemo) return <DemoPage />;

  if (loading) return <LoadingScreen />;

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/app" /> : <LandingPage />} />
      <Route path="/auth" element={user ? <Navigate to="/app" /> : <AuthPage />} />
      <Route path="/app/*" element={user ? <MainApp /> : <Navigate to="/auth" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
