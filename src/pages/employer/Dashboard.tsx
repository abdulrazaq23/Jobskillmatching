import { useState, ReactNode } from "react";
import { Link, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Briefcase, Users, Search, Plus, Star, Filter, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { SecurityModal } from "../../components/SecurityModal";

export default function EmployerDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <aside className="w-64 bg-[#0B1120] text-white flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-orange-500 rounded-full" />
            </div>
            <span className="text-xl font-bold">GradMatch</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <NavItem to="/employer" icon={<LayoutDashboard />} label="Recruitment Hub" active={location.pathname === '/employer'} />
          <NavItem to="/employer/jobs" icon={<Briefcase />} label="Job Postings" active={location.pathname === '/employer/jobs'} />
          <NavItem to="/employer/candidates" icon={<Users />} label="Candidate Search" active={location.pathname === '/employer/candidates'} />
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-emerald-950 border border-emerald-700 flex items-center justify-center text-emerald-400 font-bold text-xs shrink-0">
                {user?.name.split(' ').map(n => n[0]).join('') || 'EMP'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{user?.name || 'Recruiter'}</p>
                <p className="text-[11px] text-gray-400 truncate">{user?.organization || 'Employer'}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => setIsSecurityOpen(true)}
              className="flex-1 py-1.5 px-2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors"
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
          <Route path="/jobs" element={<JobPostings />} />
          <Route path="/candidates" element={<CandidateSearch />} />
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
          ? 'bg-blue-600 text-white font-medium' 
          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Entry-Level Talent Recruitment</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Post New Job
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Active Jobs" value="12" trend="+2" />
        <StatCard title="Total Applicants" value="348" trend="+45" />
        <StatCard title="AI Screened" value="312" trend="+30" />
        <StatCard title="Interviews Scheduled" value="18" trend="+5" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top AI-Ranked Candidates</h2>
          <div className="space-y-4">
            <CandidateRow name="Sarah Jenkins" role="Frontend Dev" score={98} status="Reviewing" />
            <CandidateRow name="Michael Chen" role="Data Analyst" score={95} status="Contacted" />
            <CandidateRow name="Emily Rodriguez" role="UX Designer" score={92} status="New" />
            <CandidateRow name="David Kim" role="Frontend Dev" score={89} status="New" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Job Postings</h2>
          <div className="space-y-4">
            <JobSummary title="Junior Frontend Dev" applicants={145} />
            <JobSummary title="Data Analyst Intern" applicants={89} />
            <JobSummary title="UX/UI Designer" applicants={114} />
          </div>
          <button className="w-full mt-6 py-2 text-sm font-medium text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50">
            View All Jobs
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-sm font-medium text-gray-500 mb-2">{title}</h3>
      <div className="flex items-end gap-3">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        <p className="text-sm font-medium text-green-600 mb-1">{trend} this week</p>
      </div>
    </div>
  );
}

function CandidateRow({ name, role, score, status }: any) {
  return (
    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium">
          {name.split(' ').map((n: string) => n[0]).join('')}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{name}</p>
          <p className="text-xs text-gray-500">Applied for: {role}</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-right">
          <div className="flex items-center gap-1 text-sm font-bold text-green-600">
            <Star className="w-4 h-4 fill-current" /> {score}
          </div>
          <p className="text-xs text-gray-500">AI Score</p>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
          status === 'New' ? 'bg-blue-50 text-blue-700' :
          status === 'Reviewing' ? 'bg-yellow-50 text-yellow-700' :
          'bg-green-50 text-green-700'
        }`}>
          {status}
        </span>
      </div>
    </div>
  );
}

function JobSummary({ title, applicants }: any) {
  return (
    <div className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-0 last:pb-0">
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-xs text-gray-500">{applicants} applicants</p>
    </div>
  );
}

function JobPostings() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage Job Postings</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Create Posting
        </button>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center text-gray-500">
        Job postings list will appear here.
      </div>
    </div>
  );
}

function CandidateSearch() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">AI Candidate Search</h1>
      
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mb-6 flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by skills, university, or keywords..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50">
          <Filter className="w-4 h-4" /> Filters
        </button>
        <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700">
          Search
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-500">
              <th className="p-4 font-medium">Candidate</th>
              <th className="p-4 font-medium">Top Skills</th>
              <th className="p-4 font-medium">Education</th>
              <th className="p-4 font-medium text-center">AI Match Score</th>
              <th className="p-4 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <CandidateSearchRow 
              name="Alex Johnson" 
              degree="BSc Computer Science" 
              skills={['React', 'Node.js', 'AWS']} 
              score={96} 
            />
            <CandidateSearchRow 
              name="Maria Garcia" 
              degree="MSc Data Science" 
              skills={['Python', 'SQL', 'Machine Learning']} 
              score={91} 
            />
            <CandidateSearchRow 
              name="James Wilson" 
              degree="BA Graphic Design" 
              skills={['Figma', 'Adobe CC', 'UI/UX']} 
              score={85} 
            />
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CandidateSearchRow({ name, degree, skills, score }: any) {
  return (
    <tr className="hover:bg-gray-50">
      <td className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium">
            {name.split(' ').map((n: string) => n[0]).join('')}
          </div>
          <span className="font-medium text-gray-900">{name}</span>
        </div>
      </td>
      <td className="p-4">
        <div className="flex flex-wrap gap-1">
          {skills.map((s: string) => (
            <span key={s} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md">{s}</span>
          ))}
        </div>
      </td>
      <td className="p-4 text-sm text-gray-600">{degree}</td>
      <td className="p-4">
        <div className="flex justify-center items-center gap-1 text-green-600 font-bold">
          <Star className="w-4 h-4 fill-current" /> {score}%
        </div>
      </td>
      <td className="p-4 text-right">
        <button className="text-sm font-medium text-blue-600 hover:text-blue-800">View Profile</button>
      </td>
    </tr>
  );
}
