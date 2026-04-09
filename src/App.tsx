/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  FileSpreadsheet, 
  Code2, 
  LayoutDashboard, 
  ChevronRight,
  Github,
  Linkedin,
  Mail
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import SQLSection from './components/SQLSection';
import SpreadsheetSection from './components/SpreadsheetSection';
import PythonSection from './components/PythonSection';

type Section = 'dashboard' | 'sql' | 'spreadsheet' | 'python';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'sql', label: 'SQL Proficiency', icon: Database },
    { id: 'spreadsheet', label: 'Spreadsheet Analysis', icon: FileSpreadsheet },
    { id: 'python', label: 'Python Logic', icon: Code2 },
  ];

  return (
    <div className="flex h-screen bg-platinum-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-platinum-900 text-white flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center">
              <Database className="text-white" size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">PlatinumRx</h1>
              <p className="text-xs text-platinum-400">Data Portfolio</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id as Section)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                  activeSection === item.id 
                    ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/20" 
                    : "text-platinum-400 hover:bg-platinum-800 hover:text-white"
                )}
              >
                <item.icon size={20} className={cn(
                  "transition-colors",
                  activeSection === item.id ? "text-white" : "text-platinum-500 group-hover:text-white"
                )} />
                <span className="font-medium">{item.label}</span>
                {activeSection === item.id && (
                  <ChevronRight size={16} className="ml-auto" />
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-platinum-800">
          <div className="flex items-center gap-4 mb-4">
            <a href="https://github.com/veerababu-g" className="text-platinum-500 hover:text-white transition-colors"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/veerababu-girajala/" className="text-platinum-500 hover:text-white transition-colors"><Linkedin size={18} /></a>
            <a href="mailto:gveera2211@gmail.com" className="text-platinum-500 hover:text-white transition-colors"><Mail size={18} /></a>
          </div>
          <p className="text-[10px] text-platinum-600 uppercase tracking-widest font-bold">
            © 2026 Portfolio
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-platinum-200 px-8 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-platinum-800 capitalize">
            {activeSection.replace('-', ' ')}
          </h2>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-platinum-900">Veerababu</p>
              <p className="text-xs text-platinum-500">Data Analyst Candidate</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-platinum-200 border-2 border-white shadow-sm overflow-hidden">
              <img 
                src="https://picsum.photos/seed/analyst/100/100" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeSection === 'dashboard' && <DashboardOverview onNavigate={setActiveSection} />}
              {activeSection === 'sql' && <SQLSection />}
              {activeSection === 'spreadsheet' && <SpreadsheetSection />}
              {activeSection === 'python' && <PythonSection />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function DashboardOverview({ onNavigate }: { onNavigate: (s: Section) => void }) {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-brand-primary to-brand-secondary rounded-2xl p-8 text-white shadow-xl">
        <h1 className="text-3xl font-bold mb-4">Welcome to my Data Portfolio</h1>
        <p className="text-blue-100 max-w-2xl text-lg leading-relaxed">
          This project demonstrates a comprehensive set of data analysis skills, including advanced SQL querying, 
          complex spreadsheet manipulations, and efficient Python programming logic.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { 
            id: 'sql', 
            title: 'SQL Mastery', 
            desc: 'Schema design and complex analytical queries for Hotel & Clinic systems.',
            icon: Database,
            color: 'bg-blue-500'
          },
          { 
            id: 'spreadsheet', 
            title: 'Spreadsheet Analysis', 
            desc: 'Advanced lookups, time-based analysis, and data visualization.',
            icon: FileSpreadsheet,
            color: 'bg-emerald-500'
          },
          { 
            id: 'python', 
            title: 'Python Logic', 
            desc: 'Efficient algorithms for data conversion and string manipulation.',
            icon: Code2,
            color: 'bg-amber-500'
          },
        ].map((card) => (
          <button
            key={card.id}
            onClick={() => onNavigate(card.id as Section)}
            className="group bg-white p-6 rounded-xl border border-platinum-200 shadow-sm hover:shadow-md transition-all text-left"
          >
            <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-white", card.color)}>
              <card.icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-platinum-900 mb-2 group-hover:text-brand-primary transition-colors">
              {card.title}
            </h3>
            <p className="text-platinum-500 text-sm leading-relaxed">
              {card.desc}
            </p>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-platinum-200 p-8">
        <h2 className="text-xl font-bold mb-6">Assignment Objectives</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            "Database Management (SQL): Creating schemas and querying data.",
            "Data Manipulation (Spreadsheets): VLOOKUP, XLOOKUP, and time analysis.",
            "Programming Logic (Python): Time conversion and string manipulation.",
            "Visual Communication: Presenting data insights clearly and effectively."
          ].map((obj, i) => (
            <div key={i} className="flex items-start gap-3 p-4 bg-platinum-50 rounded-lg border border-platinum-100">
              <div className="w-6 h-6 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-bold">{i + 1}</span>
              </div>
              <p className="text-platinum-700 text-sm font-medium">{obj}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
