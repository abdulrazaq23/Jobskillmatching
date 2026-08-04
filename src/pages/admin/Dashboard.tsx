import { useState, ReactNode } from "react";
import { Link, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, BarChart3, TrendingUp, Settings, Users, LogOut, ShieldCheck } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useAuth } from "../../context/AuthContext";
import { SecurityModal } from "../../components/SecurityModal";

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <aside className="w-64 bg-indigo-950 text-white flex flex-col">
        <div className="p-6 border-b border-indigo-900">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-indigo-600 rounded-full" />
            </div>
            <span className="text-xl font-bold">GradMatch Admin</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <NavItem to="/admin" icon={<LayoutDashboard />} label="Overview" active={location.pathname === '/admin'} />
          <NavItem to="/admin/employability" icon={<BarChart3 />} label="Employability Analytics" active={location.pathname === '/admin/employability'} />
          <NavItem to="/admin/skills" icon={<TrendingUp />} label="Skill Demand" active={location.pathname === '/admin/skills'} />
          <NavItem to="/admin/platform" icon={<Settings />} label="Platform Management" active={location.pathname === '/admin/platform'} />
        </nav>

        <div className="p-4 border-t border-indigo-900 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-indigo-900 border border-indigo-700 flex items-center justify-center text-indigo-300 font-bold text-xs shrink-0">
                {user?.name.split(' ').map(n => n[0]).join('') || 'ADM'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{user?.name || 'Administrator'}</p>
                <p className="text-[11px] text-indigo-300 truncate">{user?.organization || 'University Admin'}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => setIsSecurityOpen(true)}
              className="flex-1 py-1.5 px-2 bg-indigo-900/80 hover:bg-indigo-800 text-indigo-200 text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors"
              title="Security & 2FA"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Security
            </button>
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="py-1.5 px-2 bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-800 text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      <SecurityModal isOpen={isSecurityOpen} onClose={() => setIsSecurityOpen(false)} />

      <main className="flex-1 overflow-y-auto p-8">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/employability" element={<EmployabilityAnalytics />} />
          <Route path="/skills" element={<SkillDemand />} />
          <Route path="/platform" element={<PlatformManagement />} />
        </Routes>
      </main>
    </div>
  );
}

function NavItem({ to, icon, label, active }: { to: string, icon: ReactNode, label: string, active: boolean }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
        active 
          ? 'bg-indigo-800 text-white font-medium' 
          : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'
      }`}
    >
      <span className="w-5 h-5">{icon}</span>
      {label}
    </Link>
  );
}

function Overview() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">University Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Graduates Registered" value="4,250" icon={<Users className="w-6 h-6 text-indigo-600" />} />
        <StatCard title="Overall Placement Rate" value="78%" icon={<BarChart3 className="w-6 h-6 text-green-600" />} />
        <StatCard title="Active Employer Partners" value="156" icon={<TrendingUp className="w-6 h-6 text-blue-600" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Placement by Department</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Computer Sci', rate: 92 },
                { name: 'Engineering', rate: 85 },
                { name: 'Business', rate: 78 },
                { name: 'Arts', rate: 65 },
                { name: 'Sciences', rate: 70 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="rate" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Rising Skills (Industry Demand)</h2>
          <div className="space-y-4">
            <SkillTrend skill="Generative AI" growth="+145%" />
            <SkillTrend skill="Cloud Architecture" growth="+82%" />
            <SkillTrend skill="Data Engineering" growth="+64%" />
            <SkillTrend skill="Cybersecurity" growth="+58%" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">{title}</h3>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
      <div className="p-3 bg-gray-50 rounded-lg">
        {icon}
      </div>
    </div>
  );
}

function SkillTrend({ skill, growth }: any) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
      <span className="font-medium text-gray-900">{skill}</span>
      <span className="text-sm font-bold text-green-600 bg-green-100 px-2 py-1 rounded-md">{growth}</span>
    </div>
  );
}

function EmployabilityAnalytics() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Graduate Employability Analytics</h1>
      
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Employment Rate Trend (Last 5 Years)</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={[
              { year: '2020', rate: 68 },
              { year: '2021', rate: 72 },
              { year: '2022', rate: 75 },
              { year: '2023', rate: 74 },
              { year: '2024', rate: 78 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="year" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} domain={[50, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="rate" stroke="#4f46e5" strokeWidth={3} dot={{r: 6}} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function SkillDemand() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Industry Skill Demand Tracking</h1>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center text-gray-500">
        Detailed skill demand matrix and gap analysis between curriculum and industry needs will appear here.
      </div>
    </div>
  );
}

function PlatformManagement() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Platform Management</h1>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center text-gray-500">
        User management, employer approvals, and system settings will appear here.
      </div>
    </div>
  );
}
