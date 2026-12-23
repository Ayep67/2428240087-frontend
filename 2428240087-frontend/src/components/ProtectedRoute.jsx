import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function ProtectedRoute() {
  const { loading, isAuthenticated } = useAuth();
  if (loading) return <div className="route-loading"><span className="spinner" />Memeriksa sesi...</div>;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
