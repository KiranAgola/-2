import React from 'react';
import { AppMode } from '../types';
import { Play, Calculator, FileText, History, User, Building, Calendar, CheckCircle2, Award } from 'lucide-react';

interface SetupScreenProps {
  studentName: string;
  setStudentName: (val: string) => void;
  schoolName: string;
  setSchoolName: (val: string) => void;
  date: string;
  setDate: (val: string) => void;
  onStartCardAssessment: () => void;
  onStartInteractiveTest: () => void;
  onViewPaper: () => void;
  onViewHistory: () => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({
  studentName,
  setStudentName,
  schoolName,
  setSchoolName,
  date,
  setDate,
  onStartCardAssessment,
  onStartInteractiveTest,
  onViewPaper,
  onViewHistory
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-in fade-in duration-300">
      
      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 rounded-3xl p-6 sm:p-8 text-slate-950 shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <Calculator className="w-80 h-80" />
        </div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-slate-950/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold tracking-wider text-slate-950 uppercase mb-3">
            <Award className="w-4 h-4 text-slate-950" /> બેઝલાઈન સર્વે પ્રશ્નાવલી - ગણિત
          </div>
          <h2 className="font-baloo text-3xl sm:text-4xl font-extrabold leading-tight mb-3">
            ધોરણ 5 ગણિત બેઝલાઈન મૂલ્યાંકન અને ટ્રેકર
          </h2>
          <p className="text-slate-900 font-medium text-sm sm:text-base leading-relaxed mb-4">
            પ્રશ્ન 1 થી 16 (કુલ 52 પેટા પ્રશ્નો) સાથેનું સંપૂર્ણ ગણિત બેઝલાઈન સર્વે પત્રક. વિદ્યાર્થીની ક્ષમતા ચકાસી ટ્રેકર નંબરો સ્વયંસંચાલિત રીતે રેકોર્ડ કરો.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-950/80">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> 52 ગણિત પ્રશ્નો</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> ઓટો ટ્રેકિંગ અને PDF</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> લાઈવ રફ પેડ/ગણતરી બોર્ડ</span>
          </div>
        </div>
      </div>

      {/* Input Form & Mode Choices */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Student Information Inputs */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-md border border-slate-200/80">
          <h3 className="font-baloo text-xl font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <User className="w-5 h-5 text-amber-500" /> વિદ્યાર્થી અને શાળાની વિગત
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" /> વિદ્યાર્થીનું નામ (વૈકલ્પિક)
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="દા.ત. પટેલ અક્ષર રમેશભાઈ"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none text-sm transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-slate-400" /> શાળાનું નામ (વૈકલ્પિક)
              </label>
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="દા.ત. પ્રાથમિક શાળા જામનગર"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none text-sm transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" /> તારીખ
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none text-sm transition bg-slate-50"
              />
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
            💡 નોંધ: શિક્ષકો આ એપ્લિકેશન દ્વારા વિદ્યાર્થીનું એક પછી એક પ્રશ્નનું મોખિક અથવા લેખિત મૂલ્યાંકન કરી શકે છે, અથવા વિદ્યાર્થી જાતે ઓનલાઈન ટેસ્ટ આપી શકે છે.
          </div>
        </div>

        {/* Action Mode Choices */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-baloo text-xl font-bold text-slate-800 mb-2">
            કાર્યપદ્ધતિ પસંદ કરો:
          </h3>

          {/* Option 1: Card Assessment Mode for Teachers */}
          <div 
            onClick={onStartCardAssessment}
            className="group bg-white rounded-2xl p-5 shadow-md hover:shadow-xl border-2 border-slate-200 hover:border-amber-500 cursor-pointer transition-all duration-200 relative overflow-hidden"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center group-hover:scale-110 transition shrink-0">
                <Play className="w-6 h-6 fill-amber-700 ml-0.5" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-baloo text-lg font-bold text-slate-900 group-hover:text-amber-600 transition">
                    1. શિક્ષક મૂલ્યાંકન (કાર્ડ મોડ)
                  </h4>
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    મૂલ્યાંકનકાર માટે
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  એક એક પ્રશ્ન પ્લેશકાર્ડ સ્વરૂપે સ્ક્રીન પર આવશે. શિક્ષક વિદ્યાર્થીના જવાબ મુજબ 'આવડે છે (✓)' કે 'નથી આવડ્યું (✗)' નોંધશે. ઓટોમેટિક ટ્રેકર નંબર જનરેટ થશે.
                </p>
              </div>
            </div>
          </div>

          {/* Option 2: Student Interactive Test */}
          <div 
            onClick={onStartInteractiveTest}
            className="group bg-white rounded-2xl p-5 shadow-md hover:shadow-xl border-2 border-slate-200 hover:border-indigo-500 cursor-pointer transition-all duration-200 relative overflow-hidden"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center group-hover:scale-110 transition shrink-0">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-baloo text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition">
                    2. ઓનલાઈન ડિજિટલ ટેસ્ટ (વિદ્યાર્થી માટે)
                  </h4>
                  <span className="bg-indigo-100 text-indigo-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    સ્વયં પ્રેક્ટિસ
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  વિદ્યાર્થી સ્ક્રીન પર અંક/જવાબ ટાઈપ કરી શકે છે અને રફ ગણતરી માટે લાઈવ ડિજિટલ રફ પેડનો ઉપયોગ કરી શકે છે. ત્વરિત સાચો જવાબ તપાસો.
                </p>
              </div>
            </div>
          </div>

          {/* Option 3: Full Paper View & Print */}
          <div 
            onClick={onViewPaper}
            className="group bg-white rounded-2xl p-5 shadow-md hover:shadow-xl border-2 border-slate-200 hover:border-emerald-500 cursor-pointer transition-all duration-200 relative overflow-hidden"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-baloo text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition">
                    3. મૂળ પ્રશ્નપત્ર અને પ્રિન્ટ મોડ
                  </h4>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    PDF / પ્રિન્ટ
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  PDF પેપર જેવું જ સંપૂર્ણ પ્રશ્નપત્ર જુઓ અને પ્રિન્ટ આઉટ મેળવો. ઓફલાઈન પેપર આપવા માટે ઉત્તમ.
                </p>
              </div>
            </div>
          </div>

          {/* Option 4: History & Saved Records */}
          <div 
            onClick={onViewHistory}
            className="group bg-white rounded-2xl p-5 shadow-md hover:shadow-xl border-2 border-slate-200 hover:border-slate-600 cursor-pointer transition-all duration-200 relative overflow-hidden"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:scale-110 transition shrink-0">
                <History className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-baloo text-lg font-bold text-slate-900 group-hover:text-slate-700 transition">
                  4. સાચવેલ મૂલ્યાંકન રિપોર્ટ / ઈતિહાસ
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  અગાઉ મૂલ્યાંકન કરેલ તમામ વિદ્યાર્થીઓના અહેવાલ જુઓ, ડિલીટ કરો અથવા ફરી PDF ડાઉનલોડ કરો.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
