import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import Loader from '../Loader/Loader';

interface PrivateRouteProps {
  children: ReactNode;
}

/**
 * Private page: guests are sent to the home page.
 * <Route path='user/:userId' element={<PrivateRoute><UserPage /></PrivateRoute>} />
 */
export default function PrivateRoute({ children }: PrivateRouteProps) {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const isAuthChecking = useAuthStore((state) => state.isAuthChecking);

  // Wait for the session to be restored after a reload.
  if (isAuthChecking) return <Loader />;

  return isLoggedIn ? children : <Navigate to='/' replace />;
}
