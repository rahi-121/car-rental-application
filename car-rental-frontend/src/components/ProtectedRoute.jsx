import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { isAuthenticated, getUserRole } from '../utils/auth';

const ProtectedRoute = ({ allowedRoles }) => {
  if (!isAuthenticated()) {
    return <Navigate to='/login' replace />;
  }

  if (allowedRoles && allowedRoles.length > 0) {
    const role = getUserRole();
    // Normalize role comparison (e.g., 'ROLE_ADMIN' vs 'ADMIN')
    const normalizedRole = role ? role.replace('ROLE_', '') : '';
    const hasRole = allowedRoles.some(r => r === normalizedRole);
    
    if (!hasRole) {
      // Redirect to appropriate dashboard based on role or home
      return <Navigate to='/' replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;