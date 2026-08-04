import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, ShieldCheck, LogOut, User, LayoutDashboard, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { SecurityModal } from "./SecurityModal";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="flex items-center justify-between px-8 py-5 bg-[#0B1120] border-b border-gray-800/80 text-white relative z-40">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-orange-500 rounded-full" />
          </div>
          <span className="text-xl font-bold tracking-tight">Jobfinder</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <Link to="/graduate" className="hover:text-white transition-colors">Graduate Portal</Link>
          <Link to="/employer" className="hover:text-white transition-colors">Employer Portal</Link>
          <Link to="/admin" className="hover:text-white transition-colors">University Analytics</Link>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center gap-3 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs uppercase">
                  {user.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-semibold text-white flex items-center gap-1">
                    {user.name}
                    <span className="px-1.5 py-0.2 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-[10px] uppercase font-mono">
                      {user.role}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400">{user.email}</div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {/* User Dropdown Menu */}
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 space-y-1 text-xs text-slate-300">
                  <div className="px-3 py-2 border-b border-slate-800 mb-1">
                    <p className="font-semibold text-white">{user.name}</p>
                    <p className="text-slate-400 text-[11px] truncate">{user.organization || user.email}</p>
                  </div>

                  <Link
                    to={`/${user.role}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-slate-800 rounded-lg text-slate-200 transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-blue-400" /> My {user.role.toUpperCase()} Dashboard
                  </Link>

                  <button
                    onClick={() => {
                      setIsSecurityOpen(true);
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-800 rounded-lg text-slate-200 transition-colors text-left"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> Security & 2FA
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                      navigate('/');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 hover:bg-rose-950/40 text-rose-400 rounded-lg transition-colors text-left font-medium"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link 
                to="/login" 
                className="px-5 py-2 text-sm font-medium border border-gray-600 rounded-md hover:bg-gray-800 transition-colors flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5 text-slate-400" /> Sign in
              </Link>
              <Link 
                to="/login" 
                className="px-5 py-2 text-sm font-medium bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
              >
                Post a Job
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Security Settings Modal */}
      <SecurityModal
        isOpen={isSecurityOpen}
        onClose={() => setIsSecurityOpen(false)}
      />
    </>
  );
}
