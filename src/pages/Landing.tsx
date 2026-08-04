import { ArrowUpRight, MapPin, Building2, GraduationCap, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-white font-sans overflow-hidden flex flex-col">
      <Navbar />
      
      <main className="flex-1 relative flex flex-col justify-center px-8 md:px-16 lg:px-24 py-12">
        {/* Background decorative elements */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-500 rounded-full opacity-50" />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 border border-gray-500 rotate-45 opacity-30" />
        <div className="absolute top-1/3 right-1/3 text-gray-600 font-serif text-4xl opacity-20">J</div>
        <div className="absolute bottom-1/4 left-1/2 text-gray-600 font-serif text-4xl opacity-20">S</div>

        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="max-w-xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              "Find the job<br />that fits your life."
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-400 text-lg mb-10 leading-relaxed max-w-md"
            >
              Send your resume to agencies and get your dream job easily with our AI-driven matching platform.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link 
                to="/graduate" 
                className="px-8 py-3 bg-orange-500 text-white font-medium rounded-md hover:bg-orange-600 transition-colors"
              >
                Find Jobs
              </Link>
              <Link 
                to="/graduate" 
                className="px-8 py-3 border border-gray-600 text-white font-medium rounded-md hover:bg-gray-800 transition-colors"
              >
                Create Account
              </Link>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative hidden lg:block"
          >
            {/* Abstract 3D shape placeholder */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-transparent rounded-full blur-3xl" />
              <div className="absolute inset-4 bg-gradient-to-br from-gray-800 to-[#0B1120] rounded-full border border-gray-700 overflow-hidden flex items-center justify-center shadow-2xl">
                 {/* Simulating the VR headset / abstract tech object from the image */}
                 <div className="relative w-3/4 h-3/4 bg-gradient-to-b from-gray-300 to-gray-500 rounded-3xl shadow-inner flex items-center justify-center transform -rotate-12">
                    <div className="w-1/2 h-1/2 bg-gray-900 rounded-xl shadow-2xl border-4 border-gray-700" />
                    <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
                 </div>
              </div>
              <div className="absolute top-8 right-8 bg-[#0B1120] p-2 rounded-full border border-gray-700">
                <ArrowUpRight className="w-5 h-5 text-white" />
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Bottom Features Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-8 md:px-16 lg:px-24 pb-8">
        <FeatureCard 
          icon={<MapPin className="w-6 h-6" />}
          title="Global Reach"
          subtitle="Find opportunities anywhere"
        />
        <FeatureCard 
          icon={<Building2 className="w-6 h-6" />}
          title="Top Companies"
          subtitle="Featured organizations"
          active
        />
        <FeatureCard 
          icon={<GraduationCap className="w-6 h-6" />}
          title="University Partners"
          subtitle="Grow your career"
        />
        <FeatureCard 
          icon={<Users className="w-6 h-6" />}
          title="Prepared Candidates"
          subtitle="Match with the best"
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, subtitle, active = false }: { icon: ReactNode, title: string, subtitle: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl transition-colors ${active ? 'bg-gray-800/50 border border-gray-700' : 'hover:bg-gray-800/30'}`}>
      <div className={`p-3 rounded-lg ${active ? 'bg-gray-700 text-white' : 'text-gray-400'}`}>
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
      </div>
    </div>
  );
}
