import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth, UserRole } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { 
  GraduationCap, 
  Briefcase, 
  Building2, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  AlertCircle, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  RefreshCw,
  KeyRound
} from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, demoLogin, isLoading, lockoutTimer, clearLockout, verifyMFACode } = useAuth();

  // Redirect state if redirected from ProtectedRoute
  const redirectPath = (location.state as any)?.from;
  const redirectReason = (location.state as any)?.reason;

  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [role, setRole] = useState<UserRole>('graduate');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [degree, setDegree] = useState('');

  // 2FA state
  const [requiresMFA, setRequiresMFA] = useState(false);
  const [mfaCode, setMfaCode] = useState('');

  // Status/Error
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Password entropy score (0-100)
  const calculatePasswordStrength = (pass: string) => {
    let score = 0;
    if (!pass) return score;
    if (pass.length >= 8) score += 30;
    if (/[A-Z]/.test(pass)) score += 20;
    if (/[0-9]/.test(pass)) score += 20;
    if (/[^A-Za-z0-9]/.test(pass)) score += 30;
    return Math.min(score, 100);
  };

  const passStrength = calculatePasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (mode === 'signin') {
      const res = await login(email, password, role, requiresMFA ? mfaCode : undefined);
      if (res.requiresMFA) {
        setRequiresMFA(true);
        setError(res.error || 'Please enter the 6-digit 2FA code sent to your device (Use 123456 for demo)');
        return;
      }

      if (!res.success) {
        setError(res.error || 'Authentication failed. Please check your credentials.');
        return;
      }

      // Success
      const target = redirectPath || `/${role}`;
      navigate(target, { replace: true });
    } else {
      // Register
      if (!name || !email || !password) {
        setError('Please complete all required fields.');
        return;
      }

      const res = await register({
        name,
        email,
        pass: password,
        role,
        organization,
        degree
      });

      if (!res.success) {
        setError(res.error || 'Registration failed.');
        return;
      }

      setSuccessMsg('Account created successfully! Redirecting...');
      setTimeout(() => {
        navigate(`/${role}`, { replace: true });
      }, 1000);
    }
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyMFACode(mfaCode)) {
      const target = redirectPath || `/${role}`;
      navigate(target, { replace: true });
    } else {
      setError('Invalid 2FA code. Please use 123456 or 654321.');
    }
  };

  const handleQuickDemo = (selectedRole: UserRole) => {
    demoLogin(selectedRole);
    const target = redirectPath || `/${selectedRole}`;
    navigate(target, { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 md:p-10 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md relative z-10 space-y-6">
          
          {/* Top Title & Role Switcher */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-semibold text-blue-400">
              <ShieldCheck className="w-3.5 h-3.5" /> Secure Authentication Portal
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              {mode === 'signin' ? 'Sign In to GradMatch' : 'Create Your Account'}
            </h1>
            <p className="text-xs md:text-sm text-slate-400">
              AI-Powered Graduate Skill & Opportunity Matching
            </p>
          </div>

          {/* Role Selection Tabs */}
          <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-medium">
            <button
              type="button"
              onClick={() => { setRole('graduate'); setError(null); }}
              className={`py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                role === 'graduate'
                  ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <GraduationCap className="w-4 h-4" /> Graduate
            </button>

            <button
              type="button"
              onClick={() => { setRole('employer'); setError(null); }}
              className={`py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                role === 'employer'
                  ? 'bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Briefcase className="w-4 h-4" /> Employer
            </button>

            <button
              type="button"
              onClick={() => { setRole('admin'); setError(null); }}
              className={`py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                role === 'admin'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Building2 className="w-4 h-4" /> Admin
            </button>
          </div>

          {/* Account Action Banner if redirected */}
          {redirectReason && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Please authenticate as a <strong>{role.toUpperCase()}</strong> to continue.</span>
            </div>
          )}

          {/* Quick Demo 1-Click Login Card */}
          <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Instant Demo Access
              </span>
              <span className="text-[10px] text-slate-500">1-Click Auth</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('graduate')}
                className="p-2.5 bg-blue-950/60 hover:bg-blue-900/80 border border-blue-800/80 text-blue-300 rounded-xl text-xs font-semibold flex flex-col items-center gap-1 transition-colors"
              >
                <GraduationCap className="w-4 h-4 text-blue-400" />
                <span>As Graduate</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('employer')}
                className="p-2.5 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-800/80 text-emerald-300 rounded-xl text-xs font-semibold flex flex-col items-center gap-1 transition-colors"
              >
                <Briefcase className="w-4 h-4 text-emerald-400" />
                <span>As Employer</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('admin')}
                className="p-2.5 bg-indigo-950/60 hover:bg-indigo-900/80 border border-indigo-800/80 text-indigo-300 rounded-xl text-xs font-semibold flex flex-col items-center gap-1 transition-colors"
              >
                <Building2 className="w-4 h-4 text-indigo-400" />
                <span>As Admin</span>
              </button>
            </div>
          </div>

          {/* Form Container */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
            
            {/* Sign In vs Register Toggle */}
            <div className="flex border-b border-slate-800 pb-3 text-xs font-semibold gap-4">
              <button
                type="button"
                onClick={() => { setMode('signin'); setRequiresMFA(false); setError(null); }}
                className={`pb-1 transition-colors border-b-2 ${
                  mode === 'signin' ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setMode('register'); setRequiresMFA(false); setError(null); }}
                className={`pb-1 transition-colors border-b-2 ${
                  mode === 'register' ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Create New Account
              </button>
            </div>

            {/* Error / Success Feedback */}
            {error && (
              <div className="p-3 bg-rose-950/60 border border-rose-800 text-rose-300 text-xs rounded-xl flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Rate-limiting lockout notice */}
            {lockoutTimer !== null && (
              <div className="p-4 bg-amber-950/80 border border-amber-800 text-amber-200 text-xs rounded-xl space-y-2">
                <div className="flex items-center gap-2 font-bold text-amber-300">
                  <Lock className="w-4 h-4 text-amber-400" /> Account Security Lockout
                </div>
                <p>
                  Multiple failed login attempts detected. Try again in <strong className="font-mono text-white text-sm">{lockoutTimer}s</strong>.
                </p>
                <button
                  type="button"
                  onClick={clearLockout}
                  className="text-[11px] text-amber-400 underline hover:text-amber-200 flex items-center gap-1 mt-1"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Security Lockout for Demo
                </button>
              </div>
            )}

            {/* MFA Verification Screen */}
            {requiresMFA ? (
              <form onSubmit={handleMfaSubmit} className="space-y-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center space-y-2">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white">Multi-Factor Authentication (2FA)</h3>
                  <p className="text-xs text-slate-400">
                    Enter the 6-digit passcode. <br />
                    <span className="text-emerald-400 font-mono">Demo Code: 123456</span>
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">2FA Verification Code</label>
                  <input
                    type="text"
                    maxLength={6}
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    placeholder="123456"
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-center font-mono text-xl tracking-widest text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl transition-colors shadow-lg shadow-blue-600/20"
                >
                  Verify & Complete Login
                </button>
              </form>
            ) : (
              /* Regular Sign In / Register Form */
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                {mode === 'register' && (
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={role === 'graduate' ? 'Alex Rivera' : 'Sarah Jenkins'}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                )}

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">
                    Email Address * ({role.toUpperCase()})
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={
                        role === 'graduate' ? 'graduate@university.edu' :
                        role === 'employer' ? 'recruiter@techcorp.com' :
                        'admin@gradmatch.edu'
                      }
                      className="w-full pl-9 pr-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {mode === 'register' && (
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">
                      {role === 'graduate' ? 'University / Institution' : 'Company Name'}
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={role === 'graduate' ? 'Stanford University' : 'Global Tech Inc'}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                )}

                {mode === 'register' && role === 'graduate' && (
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Degree Program</label>
                    <input
                      type="text"
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                      placeholder="B.S. Computer Science"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-semibold text-slate-300">Password *</label>
                    {mode === 'signin' && (
                      <span className="text-[11px] text-blue-400 hover:underline cursor-pointer">
                        Forgot Password?
                      </span>
                    )}
                  </div>

                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Entropy Meter on Register */}
                  {mode === 'register' && password && (
                    <div className="mt-2 space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>Password Strength</span>
                        <span className="font-semibold text-slate-200">
                          {passStrength < 40 ? 'Weak' : passStrength < 80 ? 'Good' : 'Strong'}
                        </span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
                        <div
                          className={`h-full transition-all duration-300 ${
                            passStrength < 40 ? 'bg-rose-500' : passStrength < 80 ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${passStrength}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading || lockoutTimer !== null}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-semibold text-xs rounded-xl transition-colors shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 mt-2"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Authenticating...
                    </>
                  ) : (
                    <>
                      {mode === 'signin' ? `Sign In as ${role.toUpperCase()}` : 'Create Account'} <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

          <p className="text-center text-[11px] text-slate-500">
            By signing in, you agree to GradMatch Security Policies and Data Privacy Standard.
          </p>

        </div>
      </main>
    </div>
  );
}
