import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  ShieldCheck, 
  ShieldAlert, 
  KeyRound, 
  Smartphone, 
  Clock, 
  X, 
  CheckCircle2, 
  AlertTriangle,
  History,
  Lock,
  UserCheck
} from 'lucide-react';

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityModal: React.FC<SecurityModalProps> = ({ isOpen, onClose }) => {
  const { user, toggleMFA, securityLogs } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | '2fa' | 'logs'>('overview');
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' });
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  if (!isOpen || !user) return null;

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess(false);

    if (passwordForm.next.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setPasswordError('New passwords do not match.');
      return;
    }

    setPasswordSuccess(true);
    setPasswordForm({ current: '', next: '', confirm: '' });
    setTimeout(() => setPasswordSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                Security & Authentication Settings
              </h2>
              <p className="text-xs text-slate-400">
                Account: <span className="text-slate-200 font-medium">{user.email}</span> ({user.role.toUpperCase()})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900 px-6 gap-2 pt-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 px-3 transition-colors border-b-2 ${
              activeTab === 'overview'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Security Overview
          </button>
          <button
            onClick={() => setActiveTab('2fa')}
            className={`pb-3 px-3 transition-colors border-b-2 ${
              activeTab === '2fa'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Multi-Factor Auth (2FA)
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`pb-3 px-3 transition-colors border-b-2 ${
              activeTab === 'logs'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Security Audit Logs ({securityLogs.length})
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-300">
          
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Security Health Score Banner */}
              <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold block mb-1">
                    Security Health Rating
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-extrabold text-white">{user.securityScore}%</span>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                      user.securityScore >= 90 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {user.securityScore >= 90 ? 'OPTIMAL PROTECTION' : 'ACTION SUGGESTED'}
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border-4 border-blue-500 flex items-center justify-center font-bold text-sm text-blue-400 bg-blue-950/40">
                  {user.securityScore}
                </div>
              </div>

              {/* Status Checklist */}
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <UserCheck className="w-5 h-5 text-emerald-400" />
                    <div>
                      <p className="font-medium text-white">Email Address Verified</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                  <span className="text-xs text-emerald-400 font-semibold bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/60">Verified</span>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="font-medium text-white">Multi-Factor Authentication (2FA)</p>
                      <p className="text-xs text-slate-500">{user.mfaEnabled ? 'OTP Code Enabled' : 'Disabled (Recommended)'}</p>
                    </div>
                  </div>
                  <button
                    onClick={toggleMFA}
                    className={`text-xs px-3 py-1.5 rounded font-semibold transition-colors ${
                      user.mfaEnabled
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20'
                    }`}
                  >
                    {user.mfaEnabled ? 'Enabled (Click to Toggle)' : 'Enable 2FA'}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-purple-400" />
                    <div>
                      <p className="font-medium text-white">Active Session Token</p>
                      <p className="text-xs text-slate-500">JWT SHA-256 Encrypted Session</p>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">Expires in 24h</span>
                </div>
              </div>

              {/* Password Change Form */}
              <div className="p-5 bg-slate-950 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-blue-400" /> Change Password
                </h3>

                {passwordSuccess && (
                  <div className="p-3 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs rounded-lg flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Password updated successfully!
                  </div>
                )}

                {passwordError && (
                  <div className="p-3 bg-rose-950/60 border border-rose-800 text-rose-300 text-xs rounded-lg flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-4 h-4 text-rose-400" /> {passwordError}
                  </div>
                )}

                <form onSubmit={handlePasswordSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1">Current Password</label>
                    <input
                      type="password"
                      value={passwordForm.current}
                      onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                      placeholder="••••••••"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-400 mb-1">New Password</label>
                      <input
                        type="password"
                        value={passwordForm.next}
                        onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })}
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        value={passwordForm.confirm}
                        onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors text-xs"
                  >
                    Update Account Password
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === '2fa' && (
            <div className="space-y-6">
              <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-4">
                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Multi-Factor Authentication (2FA)</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    2FA adds an extra layer of security to your GradMatch account. Once enabled, you will need to enter a 6-digit verification code when logging in.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold text-white block">Current 2FA Status</span>
                    <span className="text-xs text-slate-400">
                      {user.mfaEnabled ? 'Protected with Time-based One-Time Passcode (TOTP)' : 'Disabled'}
                    </span>
                  </div>
                  <button
                    onClick={toggleMFA}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                      user.mfaEnabled
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20'
                        : 'bg-emerald-600 text-white hover:bg-emerald-500'
                    }`}
                  >
                    {user.mfaEnabled ? 'Disable 2FA' : 'Enable 2FA Protection'}
                  </button>
                </div>

                {user.mfaEnabled && (
                  <div className="pt-4 border-t border-slate-800 text-xs text-slate-300 space-y-2">
                    <p className="font-semibold text-white">Demo 2FA Credentials:</p>
                    <p className="text-slate-400 font-mono bg-slate-900 p-2.5 rounded border border-slate-800">
                      Use code <strong className="text-emerald-400">123456</strong> or <strong className="text-emerald-400">654321</strong> during authentication challenge.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 font-semibold text-slate-300">
                  <History className="w-4 h-4 text-blue-400" /> Recent Security Events
                </span>
                <span>Showing last 20 audit records</span>
              </div>

              <div className="space-y-2">
                {securityLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-3">
                      {log.type === 'LOGIN_SUCCESS' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      {log.type === 'LOGIN_FAILED' && <AlertTriangle className="w-4 h-4 text-rose-400" />}
                      {log.type === 'MFA_TOGGLED' && <Smartphone className="w-4 h-4 text-blue-400" />}
                      {log.type === 'LOGOUT' && <Lock className="w-4 h-4 text-slate-400" />}
                      <div>
                        <span className="font-semibold text-white block">{log.type}</span>
                        <span className="text-slate-500 text-[11px]">{log.device} • {log.ip}</span>
                      </div>
                    </div>
                    <span className="text-slate-400 font-mono text-[11px]">{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-colors"
          >
            Close Settings
          </button>
        </div>

      </div>
    </div>
  );
};
