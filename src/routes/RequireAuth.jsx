import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export function RequireAuth({ allowedRoles, children }) {
  const { token, user } = useSelector((s) => s.auth);

  if (!token || !user) return <Navigate to="/login" replace />;

  if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
    if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  }

  return children;
}

