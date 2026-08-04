import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MermaidDiagram from '../components/MermaidDiagram';
import { 
  Network, 
  Boxes, 
  GitBranch, 
  Database, 
  Workflow, 
  Code, 
  Copy, 
  Check, 
  FileText,
  Sparkles,
  Layers,
  GraduationCap,
  Briefcase,
  Building2,
  Cpu
} from 'lucide-react';

interface DiagramDef {
  id: string;
  title: string;
  type: string;
  icon: any;
  description: string;
  category: 'architecture' | 'uml' | 'database' | 'process';
  mermaid: string;
  highlights: string[];
}

const DIAGRAMS: DiagramDef[] = [
  {
    id: 'system-architecture',
    title: 'System Architecture & Component Diagram',
    type: 'Component Diagram',
    category: 'architecture',
    icon: Network,
    description: 'High-level component interaction showing the React Vite Frontend, Node.js Proxy Server, Gemini AI Engine, Matching Engine, and Analytics Module.',
    highlights: [
      'Client Layer: React 19 SPA with Tailwind CSS & Framer Motion',
      'API Proxy Layer: Node.js Express REST API server',
      'AI Layer: Google Gemini SDK for CV/Transcript Skill Parsing',
      'Engine: Vector Cosine & Weighted Skill Gap Scoring Algorithm',
      'Analytics: University Employability & Industry Trend Aggregator'
    ],
    mermaid: `graph TB
    subgraph ClientLayer ["Client Layer (Browser SPA)"]
        UI["React 19 Frontend SPA"]
        GradMod["Graduate Module\n(CV Upload, Skill Gap, Jobs)"]
        EmpMod["Employer Module\n(Job Postings, Candidate Ranking)"]
        AdminMod["Admin Module\n(Employability & Skill Analytics)"]
        
        UI --> GradMod
        UI --> EmpMod
        UI --> AdminMod
    end

    subgraph ServerLayer ["Backend Service Layer (Node.js Express)"]
        API["Express API Gateway (:3000)"]
        AuthService["Auth & Session Manager"]
        SkillExtractorService["AI Skill Extraction Controller"]
        MatchEngineService["Candidate-Job Matching Engine"]
        AnalyticsService["Employability Data Aggregator"]

        API --> AuthService
        API --> SkillExtractorService
        API --> MatchEngineService
        API --> AnalyticsService
    end

    subgraph AILayer ["AI & Intelligence Services"]
        GeminiAPI["@google/genai SDK (Gemini Flash)"]
        ParsingPrompt["CV & Transcript NLP Skill Parser"]
        GapAnalyzer["Skill Gap Analysis & Course Mapper"]

        SkillExtractorService --> GeminiAPI
        GeminiAPI --> ParsingPrompt
        MatchEngineService --> GapAnalyzer
    end

    subgraph DataLayer ["Persistence & Analytics Storage"]
        UserDB[("User Profiles & Credentials")]
        CVStore[("CVs & Extracted Skills Store")]
        JobDB[("Job Postings & Requirements")]
        AnalyticsDB[("University Employability Metrics")]
    end

    GradMod -->|HTTPS / REST API| API
    EmpMod -->|HTTPS / REST API| API
    AdminMod -->|HTTPS / REST API| API

    AuthService --> UserDB
    SkillExtractorService --> CVStore
    MatchEngineService --> JobDB
    AnalyticsService --> AnalyticsDB
`
  },
  {
    id: 'use-case',
    title: 'UML Use Case Diagram',
    type: 'Use Case Diagram',
    category: 'uml',
    icon: Workflow,
    description: 'Captures actor roles (Graduate, Employer, University Admin, AI System) and primary business use cases across all system modules.',
    highlights: [
      'Graduate Actors: Create profile, upload CV/transcripts, view AI recommendations, execute skill gap analysis.',
      'Employer Actors: Post jobs, search candidate talent pool, view AI-ranked applicants.',
      'University Admin: Monitor placement rates, view industry skill trends, audit graduate employability.',
      'AI System System Actor: Automatic skill extraction, match score computation, course recommendation.'
    ],
    mermaid: `graph LR
    subgraph Actors
        G(("🎓 Graduate"))
        E(("💼 Employer"))
        A(("🏛️ University Admin"))
        AI(("🤖 AI Matching System"))
    end

    subgraph GradCases ["Graduate Module Use Cases"]
        UC1("Create & Edit Skill Profile")
        UC2("Upload CV & Transcript")
        UC3("Perform AI Skill Extraction")
        UC4("Run Skill Gap Analysis")
        UC5("Discover Internships & Jobs")
        UC6("Apply for Jobs")
    end

    subgraph EmpCases ["Employer Module Use Cases"]
        UC7("Post Entry-Level Job")
        UC8("Search Candidate Talent Pool")
        UC9("View AI Candidate Ranking")
        UC10("Manage Applications & Pipeline")
    end

    subgraph AdminCases ["Admin & University Use Cases"]
        UC11("View Employability Analytics")
        UC12("Track Industry Skill Demand")
        UC13("Audit University Placements")
        UC14("Manage Platform Users")
    end

    G --> UC1
    G --> UC2
    G --> UC4
    G --> UC5
    G --> UC6

    UC2 ..> UC3 : <<include>>
    UC3 --- AI
    UC4 --- AI

    E --> UC7
    E --> UC8
    E --> UC9
    E --> UC10

    UC9 --- AI

    A --> UC11
    A --> UC12
    A --> UC13
    A --> UC14
`
  },
  {
    id: 'class-diagram',
    title: 'UML Class Diagram',
    type: 'Class Diagram',
    category: 'uml',
    icon: Boxes,
    description: 'Object-oriented data model detailing entities, attributes, methods, design patterns, and structural relationships.',
    highlights: [
      'Core Models: User, GraduateProfile, EmployerProfile, JobPosting, Skill, MatchResult, SkillGap',
      'Extracted Skills: Linked to GraduateProfile with confidence weights',
      'AI Match Engine: Implements IMatchStrategy to calculate score between GraduateProfile and JobPosting'
    ],
    mermaid: `classDiagram
    class User {
        +String id
        +String email
        +String role
        +Date createdAt
        +login() Boolean
        +logout() Void
    }

    class GraduateProfile {
        +String graduateId
        +String fullName
        +String degree
        +String university
        +Float gpa
        +Integer profileCompletion
        +getSkills() Skill[]
        +uploadCV(File document) CVResult
    }

    class Skill {
        +String id
        +String name
        +String category
        +String proficiencyLevel
        +Float aiConfidence
    }

    class Document {
        +String documentId
        +String fileName
        +String fileUrl
        +String parsedText
        +Date uploadDate
        +extractSkillsWithAI() Skill[]
    }

    class EmployerProfile {
        +String employerId
        +String companyName
        +String industry
        +String website
        +postJob(JobPosting job) Void
    }

    class JobPosting {
        +String jobId
        +String title
        +String description
        +String location
        +String employmentType
        +Float salaryMin
        +Float salaryMax
        +Skill[] requiredSkills
        +Date deadline
    }

    class MatchResult {
        +String matchId
        +Float overallScore
        +Float technicalMatch
        +Float softSkillMatch
        +String[] matchingSkills
        +String[] missingSkills
        +calculateScore() Float
    }

    class SkillGapAnalysis {
        +String analysisId
        +String targetRole
        +Skill[] acquiredSkills
        +Skill[] missingSkills
        +String[] recommendedCourses
        +generateGapReport() Report
    }

    User <|-- GraduateProfile
    User <|-- EmployerProfile
    GraduateProfile "1" -- "1" Document : owns
    GraduateProfile "1" *-- "*" Skill : possesses
    JobPosting "1" *-- "*" Skill : requires
    EmployerProfile "1" -- "*" JobPosting : creates
    GraduateProfile "1" -- "*" MatchResult : evaluated_for
    JobPosting "1" -- "*" MatchResult : matched_against
    GraduateProfile "1" -- "1" SkillGapAnalysis : analyzes
`
  },
  {
    id: 'sequence-diagram',
    title: 'UML Sequence Diagram: AI Skill Extraction & Matching',
    type: 'Sequence Diagram',
    category: 'process',
    icon: GitBranch,
    description: 'Traces the chronological message flow when a graduate uploads a CV/transcript, triggers Gemini AI parsing, executes skill gap analysis, and generates candidate rankings.',
    highlights: [
      'Async Upload: Frontend posts document binary to Express backend',
      'NLP Parsing: Express invokes @google/genai SDK with structured JSON prompt',
      'Skill Normalization: Extracted skills mapped to standardized taxonomy',
      'Real-time Ranking: Job match score computed dynamically against active employer postings'
    ],
    mermaid: `sequenceDiagram
    autonumber
    actor Graduate as 🎓 Graduate
    participant SPA as 💻 React SPA
    participant Server as ⚙️ Express Server
    participant AIService as 🤖 Gemini AI Service
    participant DB as 🗄️ Database
    participant MatchEngine as ⚡ Match Engine

    Graduate->>SPA: Select & Upload CV / Transcript File
    SPA->>Server: POST /api/graduate/upload-cv (multipart/form-data)
    Server->>Server: Validate File & Store Binary
    Server->>AIService: extractSkillsFromCV(parsedText, prompt)
    
    activate AIService
    Note over AIService: Gemini Flash NLP parsing\nIdentifies technical & soft skills
    AIService-->>Server: JSON { technicalSkills[], softSkills[], gpa, degree }
    deactivate AIService

    Server->>DB: Save Extracted Skills & Update Graduate Profile
    DB-->>Server: Profile Updated Successfully

    Server->>MatchEngine: computeMatchesForGraduate(graduateId)
    activate MatchEngine
    MatchEngine->>DB: Fetch Active Job Postings
    DB-->>MatchEngine: List of Job Requirements
    Note over MatchEngine: Cosine Similarity &\nSkill Intersection Scoring
    MatchEngine-->>Server: Match Results [ { jobId, matchScore, missingSkills } ]
    deactivate MatchEngine

    Server-->>SPA: 200 OK (Extracted Skills & Job Recommendations)
    SPA->>Graduate: Render AI Extraction Card & Recommended Jobs
`
  },
  {
    id: 'erd',
    title: 'Entity Relationship Diagram (ERD)',
    type: 'ER Diagram',
    category: 'database',
    icon: Database,
    description: 'Database schema architecture defining tables, primary keys, foreign key constraints, and relational cardinalities.',
    highlights: [
      'Normalized schema for Users, Graduate Profiles, Employer Profiles, Jobs, Applications, Skills',
      'Junction Tables: graduate_skills and job_required_skills',
      'Analytics Tables: university_employability_metrics and skill_market_trends'
    ],
    mermaid: `erDiagram
    USERS ||--o| GRADUATE_PROFILES : "has profile"
    USERS ||--o| EMPLOYER_PROFILES : "has profile"
    GRADUATE_PROFILES ||--o{ DOCUMENTS : "uploads"
    GRADUATE_PROFILES ||--o{ GRADUATE_SKILLS : "has"
    SKILLS ||--o{ GRADUATE_SKILLS : "assigned_to"
    SKILLS ||--o{ JOB_REQUIRED_SKILLS : "required_by"
    JOB_POSTINGS ||--o{ JOB_REQUIRED_SKILLS : "defines"
    EMPLOYER_PROFILES ||--o{ JOB_POSTINGS : "creates"
    GRADUATE_PROFILES ||--o{ APPLICATIONS : "submits"
    JOB_POSTINGS ||--o{ APPLICATIONS : "receives"
    APPLICATIONS ||--o| MATCH_SCORES : "generates"
    UNIVERSITIES ||--o{ UNIVERSITY_METRICS : "tracks"

    USERS {
        uuid id PK
        string email
        string password_hash
        enum role
        timestamp created_at
    }

    GRADUATE_PROFILES {
        uuid id PK
        uuid user_id FK
        string full_name
        string degree
        string university
        float gpa
        integer completion_pct
    }

    EMPLOYER_PROFILES {
        uuid id PK
        uuid user_id FK
        string company_name
        string industry
        string company_size
    }

    SKILLS {
        uuid id PK
        string name
        string category
    }

    JOB_POSTINGS {
        uuid id PK
        uuid employer_id FK
        string title
        string location
        string employment_type
        decimal salary_min
        decimal salary_max
        enum status
    }

    APPLICATIONS {
        uuid id PK
        uuid graduate_id FK
        uuid job_id FK
        enum status
        timestamp applied_at
    }

    MATCH_SCORES {
        uuid id PK
        uuid application_id FK
        float score_percentage
        json matching_skills
        json missing_skills
    }

    UNIVERSITY_METRICS {
        uuid id PK
        uuid university_id FK
        integer graduation_year
        float placement_rate
        json department_rates
    }
`
  },
  {
    id: 'state-diagram',
    title: 'Graduate Application & Placement State Machine',
    type: 'State Diagram',
    category: 'process',
    icon: Layers,
    description: 'Models the finite state transitions of a graduate candidate through the job matching and recruitment funnel.',
    highlights: [
      'States: Profile Incomplete -> Profile Complete -> AI Screened -> Matched -> Applied -> Interview Scheduled -> Hired',
      'Automated triggers: CV Upload, AI Recommendation, Employer Shortlisting'
    ],
    mermaid: `stateDiagram-v2
    [*] --> Unregistered

    Unregistered --> ProfileIncomplete : Sign Up as Graduate
    
    state ProfileIncomplete {
        [*] --> PersonalDetailsAdded
        PersonalDetailsAdded --> CVUploaded : Upload CV / Transcript
        CVUploaded --> AISkillExtracted : Gemini AI Skill Extraction
    }

    ProfileIncomplete --> ProfileComplete : Verify & Confirm Skills

    state JobMatchingFunnel {
        ProfileComplete --> AIScreened : Run Skill Gap & Match Engine
        AIScreened --> JobRecommended : >70% Match Score
        JobRecommended --> ApplicationSubmitted : Graduate Applies
    }

    state EmployerPipeline {
        ApplicationSubmitted --> InReview : Employer Notified
        InReview --> AI_Ranked : AI Candidate Ranking
        AI_Ranked --> InterviewScheduled : Employer Shortlists
        InterviewScheduled --> OfferExtended : Assessment Passed
        InterviewScheduled --> Rejected : Qualification Gap
    }

    OfferExtended --> Hired : Offer Accepted
    Hired --> [*] : Employability Analytics Updated
`
  }
];

export default function Diagrams() {
  const [selectedId, setSelectedId] = useState<string>('system-architecture');
  const [activeTab, setActiveTab] = useState<'diagram' | 'code' | 'specs'>('diagram');
  const [copied, setCopied] = useState<boolean>(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const selectedDiagram = DIAGRAMS.find((d) => d.id === selectedId) || DIAGRAMS[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedDiagram.mermaid);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredDiagrams = categoryFilter === 'all'
    ? DIAGRAMS
    : DIAGRAMS.filter((d) => d.category === categoryFilter);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-slate-900 border-b border-slate-800 py-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold tracking-wide uppercase mb-2">
              <Sparkles className="w-4 h-4" /> System Architecture & UML Diagrams
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              GradMatch AI Architectural Blueprints
            </h1>
            <p className="text-slate-400 mt-2 max-w-2xl text-sm md:text-base leading-relaxed">
              Interactive UML, component, sequence, use case, state machine, and entity-relationship diagrams for the AI-driven graduate job matching platform.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/graduate"
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-600/20"
            >
              <GraduationCap className="w-4 h-4" /> Graduate Dashboard
            </Link>
            <Link
              to="/employer"
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-colors"
            >
              <Briefcase className="w-4 h-4" /> Employer Hub
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Diagram Selector */}
        <div className="lg:col-span-4 space-y-6">
          {/* Category Filter Pills */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex flex-wrap gap-1.5 text-xs font-medium">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                categoryFilter === 'all'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              All Diagrams ({DIAGRAMS.length})
            </button>
            <button
              onClick={() => setCategoryFilter('architecture')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                categoryFilter === 'architecture'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              Architecture
            </button>
            <button
              onClick={() => setCategoryFilter('uml')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                categoryFilter === 'uml'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              UML
            </button>
            <button
              onClick={() => setCategoryFilter('database')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                categoryFilter === 'database'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              Database
            </button>
            <button
              onClick={() => setCategoryFilter('process')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                categoryFilter === 'process'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              Process
            </button>
          </div>

          {/* Diagram Cards List */}
          <div className="space-y-3">
            {filteredDiagrams.map((diag) => {
              const IconComp = diag.icon;
              const isSelected = diag.id === selectedId;

              return (
                <button
                  key={diag.id}
                  onClick={() => setSelectedId(diag.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 group ${
                    isSelected
                      ? 'bg-blue-950/40 border-blue-500 shadow-lg shadow-blue-500/10'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-semibold uppercase tracking-wider ${isSelected ? 'text-blue-400' : 'text-slate-500'}`}>
                        {diag.type}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                      )}
                    </div>
                    <h3 className={`text-sm font-bold truncate mt-0.5 ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                      {diag.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                      {diag.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Summary Tech Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" /> Platform Tech Stack
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 bg-slate-950 rounded border border-slate-800/80">
                <span className="text-slate-500 block">Frontend</span>
                <span className="text-slate-200 font-semibold">React 19 + Vite</span>
              </div>
              <div className="p-2 bg-slate-950 rounded border border-slate-800/80">
                <span className="text-slate-500 block">Backend Proxy</span>
                <span className="text-slate-200 font-semibold">Node.js Express</span>
              </div>
              <div className="p-2 bg-slate-950 rounded border border-slate-800/80">
                <span className="text-slate-500 block">AI Engine</span>
                <span className="text-slate-200 font-semibold">@google/genai</span>
              </div>
              <div className="p-2 bg-slate-950 rounded border border-slate-800/80">
                <span className="text-slate-500 block">UML Engine</span>
                <span className="text-slate-200 font-semibold">Mermaid.js</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Viewer Area */}
        <div className="lg:col-span-8 flex flex-col space-y-6">
          
          {/* Top Bar for Selected Diagram */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider">
                <span>{selectedDiagram.type}</span>
                <span>•</span>
                <span className="text-slate-400">{selectedDiagram.category}</span>
              </div>
              <h2 className="text-2xl font-bold text-white mt-1">
                {selectedDiagram.title}
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                {selectedDiagram.description}
              </p>
            </div>

            {/* View Mode Tabs */}
            <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-medium self-start md:self-auto">
              <button
                onClick={() => setActiveTab('diagram')}
                className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${
                  activeTab === 'diagram' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Workflow className="w-3.5 h-3.5" /> Interactive View
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${
                  activeTab === 'code' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code className="w-3.5 h-3.5" /> Mermaid Source
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${
                  activeTab === 'specs' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" /> Key Highlights
              </button>
            </div>
          </div>

          {/* Tab 1: Interactive Diagram Render */}
          {activeTab === 'diagram' && (
            <MermaidDiagram
              id={selectedDiagram.id}
              chart={selectedDiagram.mermaid}
            />
          )}

          {/* Tab 2: Code Editor / Copy Markup */}
          {activeTab === 'code' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800 text-xs text-slate-400">
                <span className="font-mono">Mermaid Markup Definition</span>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied to Clipboard' : 'Copy Code'}
                </button>
              </div>
              <pre className="p-6 text-xs font-mono text-emerald-400 bg-slate-950 overflow-x-auto leading-relaxed">
                {selectedDiagram.mermaid}
              </pre>
            </div>
          )}

          {/* Tab 3: Key Architectural Highlights */}
          {activeTab === 'specs' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                Architectural Breakdown & Specification
              </h3>
              <ul className="space-y-3">
                {selectedDiagram.highlights.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-300 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                    <span className="w-5 h-5 rounded-full bg-blue-900/60 text-blue-400 text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quick Nav to Modules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/graduate"
              className="p-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center justify-between group transition-colors"
            >
              <div>
                <span className="text-xs text-slate-500 block">Explore Portal</span>
                <span className="text-sm font-bold text-white group-hover:text-blue-400">Graduate Module</span>
              </div>
              <GraduationCap className="w-5 h-5 text-blue-500" />
            </Link>

            <Link
              to="/employer"
              className="p-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center justify-between group transition-colors"
            >
              <div>
                <span className="text-xs text-slate-500 block">Explore Portal</span>
                <span className="text-sm font-bold text-white group-hover:text-blue-400">Employer Module</span>
              </div>
              <Briefcase className="w-5 h-5 text-emerald-500" />
            </Link>

            <Link
              to="/admin"
              className="p-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center justify-between group transition-colors"
            >
              <div>
                <span className="text-xs text-slate-500 block">Explore Portal</span>
                <span className="text-sm font-bold text-white group-hover:text-blue-400">Admin Module</span>
              </div>
              <Building2 className="w-5 h-5 text-indigo-500" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
