import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth, UserRole } from '../context/AuthContext';
import { ShieldAlert, ArrowRight, Lock } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login page with state storing target location
    return <Navigate to="/login" state={{ from: location.pathname, reason: 'unauthenticated' }} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl text-center">
          <div className="w-16 h-16 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <span className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-full text-xs font-semibold uppercase tracking-wider inline-block mb-3">
            Access Restricted
          </span>

          <h1 className="text-2xl font-bold text-white mb-2">Role Clearance Required</h1>
          <p className="text-sm text-slate-400 mb-6 leading-relaxed">
            Your account role (<strong className="text-white capitalize">{user.role}</strong>) does not have authorization to access this portal module.
          </p>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 text-left mb-6 space-y-2">
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-500">Current User:</span>
              <span className="font-semibold text-white">{user.name}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-500">Active Role:</span>
              <span className="font-mono text-amber-400 uppercase">{user.role}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Target Portal:</span>
              <span className="font-mono text-blue-400 uppercase">{allowedRoles.join(', ')}</span>
            </div>
          </div>

          <div className="space-y-3">
            <a
              href={`/${user.role}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-colors shadow-lg shadow-blue-600/20"
            >
              Go to Your {user.role.toUpperCase()} Dashboard <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/login"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-xl border border-slate-700 transition-colors"
            >
              <Lock className="w-4 h-4 text-slate-400" /> Switch Account / Re-authenticate
            </a>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
