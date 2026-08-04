import { useState, ReactNode } from "react";
import { Link, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, FileText, Target, Briefcase, User, Upload, CheckCircle2, AlertCircle, LogOut, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { SecurityModal } from "../../components/SecurityModal";

export default function GraduateDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <span className="text-xl font-bold text-gray-900">GradMatch</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <NavItem to="/graduate" icon={<LayoutDashboard />} label="Dashboard" active={location.pathname === '/graduate'} />
          <NavItem to="/graduate/profile" icon={<User />} label="Skill Profile" active={location.pathname === '/graduate/profile'} />
          <NavItem to="/graduate/documents" icon={<FileText />} label="CV & Transcripts" active={location.pathname === '/graduate/documents'} />
          <NavItem to="/graduate/analysis" icon={<Target />} label="Skill Gap Analysis" active={location.pathname === '/graduate/analysis'} />
          <NavItem to="/graduate/jobs" icon={<Briefcase />} label="Job Discovery" active={location.pathname === '/graduate/jobs'} />
        </nav>
        
        <div className="p-4 border-t border-gray-200 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-700 font-bold text-xs shrink-0">
                {user?.name.split(' ').map(n => n[0]).join('') || 'GR'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-gray-900 truncate">{user?.name || 'Graduate Student'}</p>
                <p className="text-[11px] text-gray-500 truncate">{user?.degree || user?.organization || 'Graduate'}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => setIsSecurityOpen(true)}
              className="flex-1 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors"
              title="Security & 2FA"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Security
            </button>
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="py-1.5 px-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      <SecurityModal isOpen={isSecurityOpen} onClose={() => setIsSecurityOpen(false)} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/profile" element={<SkillProfile />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/analysis" element={<SkillGap />} />
          <Route path="/jobs" element={<JobDiscovery />} />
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
          ? 'bg-blue-50 text-blue-700 font-medium' 
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <span className="w-5 h-5">{icon}</span>
      {label}
    </Link>
  );
}

function Overview() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Career Recommendation Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Profile Completion</h3>
          <p className="text-3xl font-bold text-gray-900">85%</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Matched Jobs</h3>
          <p className="text-3xl font-bold text-gray-900">24</p>
          <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
            <ArrowUpRightIcon className="w-4 h-4" /> +5 this week
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Top Skill Match</h3>
          <p className="text-3xl font-bold text-gray-900">React.js</p>
          <p className="text-sm text-gray-500 mt-2">High demand in your area</p>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-gray-900 mb-4">Recommended Career Paths</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CareerPathCard 
          title="Frontend Developer" 
          match={92} 
          missingSkills={["TypeScript", "GraphQL"]} 
          salary="$70k - $90k"
        />
        <CareerPathCard 
          title="UX/UI Designer" 
          match={78} 
          missingSkills={["Figma Prototyping", "User Research"]} 
          salary="$65k - $85k"
        />
      </div>
    </div>
  );
}

function ArrowUpRightIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7 17l9.2-9.2M17 17V7H7" />
    </svg>
  );
}

function CareerPathCard({ title, match, missingSkills, salary }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">Avg. Entry Salary: {salary}</p>
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-700 font-bold">
          {match}%
        </div>
      </div>
      
      <div className="mt-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Skills to acquire:</p>
        <div className="flex flex-wrap gap-2">
          {missingSkills.map((skill: string) => (
            <span key={skill} className="px-2 py-1 bg-orange-50 text-orange-700 text-xs rounded-md border border-orange-200">
              {skill}
            </span>
          ))}
        </div>
      </div>
      <button className="mt-6 w-full py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
        View Learning Path
      </button>
    </div>
  );
}

function SkillProfile() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Skill Profile</h1>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <p className="text-gray-600 mb-6">Manage your verified skills. These are automatically extracted from your uploaded documents and can be manually added.</p>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['JavaScript', 'React', 'Node.js', 'HTML/CSS', 'Python', 'SQL'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-200 flex items-center gap-1">
                  {skill} <button className="hover:text-blue-900">&times;</button>
                </span>
              ))}
              <button className="px-3 py-1.5 border border-dashed border-gray-300 text-gray-500 text-sm rounded-full hover:bg-gray-50">
                + Add Skill
              </button>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Soft Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['Communication', 'Teamwork', 'Problem Solving'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-green-50 text-green-700 text-sm rounded-full border border-green-200 flex items-center gap-1">
                  {skill} <button className="hover:text-green-900">&times;</button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Documents() {
  const [isUploading, setIsUploading] = useState(false);
  const [extracted, setExtracted] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setExtracted(true);
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">CV & Transcripts</h1>
      
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Upload className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Upload your documents</h3>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          Upload your CV and academic transcripts. Our AI will automatically extract your skills, experiences, and qualifications.
        </p>
        
        <button 
          onClick={handleUpload}
          disabled={isUploading}
          className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {isUploading ? 'Analyzing Document...' : 'Select Files'}
        </button>
      </div>

      {extracted && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-green-800 font-medium">AI Extraction Complete</h3>
              <p className="text-green-700 text-sm mt-1">We found 12 technical skills and 3 soft skills from your recent upload.</p>
              <button className="mt-3 text-sm font-medium text-green-800 underline">Review extracted skills</button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function SkillGap() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Skill Gap Analysis</h1>
      
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h3 className="font-medium text-gray-900">Target Role: Full Stack Developer</h3>
          <p className="text-sm text-gray-500 mt-1">Based on your preferences and current skill set</p>
        </div>
        
        <div className="p-6">
          <div className="space-y-6">
            <GapItem skill="React.js" status="acquired" />
            <GapItem skill="Node.js" status="acquired" />
            <GapItem skill="TypeScript" status="missing" course="Advanced TypeScript Masterclass" />
            <GapItem skill="AWS / Cloud Deployment" status="missing" course="AWS Certified Cloud Practitioner" />
            <GapItem skill="Docker" status="learning" progress={45} />
          </div>
        </div>
      </div>
    </div>
  );
}

function GapItem({ skill, status, course, progress }: any) {
  return (
    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg bg-gray-50/50">
      <div className="flex items-center gap-3">
        {status === 'acquired' && <CheckCircle2 className="w-5 h-5 text-green-500" />}
        {status === 'missing' && <AlertCircle className="w-5 h-5 text-orange-500" />}
        {status === 'learning' && <div className="w-5 h-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />}
        <span className="font-medium text-gray-900">{skill}</span>
      </div>
      
      <div className="text-right">
        {status === 'acquired' && <span className="text-sm text-green-600 font-medium">Acquired</span>}
        {status === 'missing' && (
          <div>
            <span className="text-sm text-orange-600 font-medium block mb-1">Missing</span>
            <span className="text-xs text-gray-500 underline cursor-pointer hover:text-blue-600">Rec: {course}</span>
          </div>
        )}
        {status === 'learning' && (
          <div className="w-32">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-blue-600 font-medium">Learning</span>
              <span className="text-gray-500">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function JobDiscovery() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Job & Internship Discovery</h1>
        <div className="flex gap-2">
          <select className="border border-gray-300 rounded-md text-sm px-3 py-1.5 bg-white">
            <option>Match Score: High to Low</option>
            <option>Date Posted</option>
          </select>
        </div>
      </div>
      
      <div className="space-y-4">
        <JobCard 
          title="Junior Frontend Engineer"
          company="TechCorp Inc."
          location="Remote"
          type="Full-time"
          match={95}
          tags={['React', 'TypeScript', 'Tailwind']}
        />
        <JobCard 
          title="Software Development Intern"
          company="Innovate Solutions"
          location="New York, NY"
          type="Internship"
          match={88}
          tags={['JavaScript', 'Node.js']}
        />
        <JobCard 
          title="Web Developer"
          company="Creative Agency"
          location="London, UK"
          type="Full-time"
          match={82}
          tags={['HTML/CSS', 'React', 'Figma']}
        />
      </div>
    </div>
  );
}

function JobCard({ title, company, location, type, match, tags }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-blue-300 transition-colors cursor-pointer">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">{type}</span>
        </div>
        <p className="text-sm text-gray-500 mb-3">{company} • {location}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag: string) => (
             <span key={tag} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md">
               {tag}
             </span>
          ))}
        </div>
      </div>
      
      <div className="flex flex-row md:flex-col items-center justify-between md:justify-center gap-4 md:gap-2 md:min-w-[120px] md:border-l md:border-gray-100 md:pl-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">{match}%</div>
          <div className="text-xs text-gray-500 font-medium">Match Score</div>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors w-full">
          Apply
        </button>
      </div>
    </div>
  );
}
