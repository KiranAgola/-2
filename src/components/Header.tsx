import React from 'react';
import { AppMode } from '../types';
import { BookOpen, CheckSquare, FileText, History, Calculator } from 'lucide-react';

interface HeaderProps {
  mode: AppMode;
  setMode: (m: AppMode) => void;
  studentName?: string;
  schoolName?: string;
}

export const Header: React.FC<HeaderProps> = ({ mode, setMode, studentName, schoolName }) => {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white shadow-xl border-b border-amber-500/30 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setMode('setup')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-baloo text-xl font-extrabold tracking-wide text-amber-300">
                ધોરણ 5 ગણિત <span className="text-white text-base font-medium">· બેઝલાઈન ટ્રેકર</span>
              </h1>
              <p className="text-xs text-slate-300">
                ગુજરાતી ગણિત બેઝલાઈન સર્વે પ્રશ્નાવલી (1 થી 52 પ્રશ્નો)
              </p>
            </div>
          </div>

          {/* Mode Switcher Nav */}
          <nav className="flex items-center gap-1.5 sm:gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-700/60 overflow-x-auto max-w-full">
            <button
              onClick={() => setMode('setup')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                mode === 'setup'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> શરૂઆત
            </button>

            <button
              onClick={() => setMode('card_assessment')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                mode === 'card_assessment'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" /> મૂલ્યાંકન કાર્ડ
            </button>

            <button
              onClick={() => setMode('interactive_test')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                mode === 'interactive_test'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-amber-300" /> ઓનલાઈન ટેસ્ટ
            </button>

            <button
              onClick={() => setMode('full_paper')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                mode === 'full_paper'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> પ્રશ્નપત્ર
            </button>

            <button
              onClick={() => setMode('history')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition ${
                mode === 'history'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <History className="w-3.5 h-3.5" /> અહેવાલ
            </button>
          </nav>

        </div>

        {/* Optional Active Student Banner */}
        {(studentName || schoolName) && (
          <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-bold">વિદ્યાર્થી:</span>
              <span className="font-semibold text-white">{studentName || 'અનામી'}</span>
              {schoolName && <span className="text-slate-400">({schoolName})</span>}
            </div>
            <span className="text-slate-400 hidden sm:inline">તારીખ: {new Date().toLocaleDateString('gu-IN')}</span>
          </div>
        )}

      </div>
    </header>
  );
};
