import React, { useRef, useState } from 'react';
import { EvaluationRecord, WrongItem } from '../types';
import { TRACKER_DESCRIPTIONS } from '../data/mathQuestions';
import { CheckCircle2, AlertTriangle, Download, ArrowRight, RotateCcw, Award, User, Building, Calendar } from 'lucide-react';
import { exportElementToPDF } from '../utils/pdfExport';

interface ResultsSummaryProps {
  record: EvaluationRecord;
  onViewWrongList: () => void;
  onRestart: () => void;
  onSaveRecord: (rec: EvaluationRecord) => void;
}

export const ResultsSummary: React.FC<ResultsSummaryProps> = ({
  record,
  onViewWrongList,
  onRestart,
  onSaveRecord
}) => {
  const printRef = useRef<HTMLDivElement | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [hoveredTracker, setHoveredTracker] = useState<number | null>(null);

  const passedCount = record.totalItems - record.wrongItems.length;
  const passPercentage = Math.round((passedCount / record.totalItems) * 100);

  const handleExportPDF = async () => {
    if (!printRef.current) return;
    setIsExporting(true);

    try {
      const filename = `Math_Baseline_Report_${record.studentName ? record.studentName.replace(/\s+/g, '_') : 'Student'}.pdf`;
      await exportElementToPDF(printRef.current, filename);
    } catch (err) {
      console.error('PDF Export Error', err);
      alert('PDF બનાવવામાં સમસ્યા આવી.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl mb-6 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-2">
          <Award className="w-8 h-8 text-amber-300" />
          <h2 className="font-baloo text-2xl sm:text-3xl font-extrabold">
            ✓ ગણિત મૂલ્યાંકન અહેવાલ પૂર્ણ થયો!
          </h2>
        </div>
        <p className="text-emerald-100 text-sm">
          વિદ્યાર્થીની ગણિત વિષયવાર સિદ્ધિ અને ટ્રેકર્સની સંપૂર્ણ વિગત નીચે મુજબ છે.
        </p>

        {/* Student details pill */}
        <div className="mt-4 pt-4 border-t border-emerald-500/50 flex flex-wrap gap-4 text-xs font-semibold text-emerald-50">
          <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-amber-300" /> {record.studentName || 'અનામી વિદ્યાર્થી'}</span>
          {record.schoolName && <span className="flex items-center gap-1.5"><Building className="w-3.5 h-3.5 text-amber-300" /> {record.schoolName}</span>}
          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-amber-300" /> {record.date}</span>
        </div>
      </div>

      {/* Printable Report Wrapper */}
      <div ref={printRef} className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-200 mb-6">
        
        {/* Printable Header ONLY visible during canvas/PDF capture */}
        <div className="hidden print:block text-center border-b pb-4 mb-4">
          <h1 className="text-2xl font-bold font-baloo">ધોરણ 5 ગણિત બેઝલાઈન મૂલ્યાંકન રિપોર્ટ</h1>
          <p className="text-sm text-slate-600">વિદ્યાર્થી: {record.studentName || '-'} | શાળા: {record.schoolName || '-'} | તારીખ: {record.date}</p>
        </div>

        {/* Summary Stat Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-center">
            <span className="text-xs font-bold text-slate-500 uppercase">કુલ પ્રશ્નો</span>
            <div className="font-baloo text-3xl font-extrabold text-slate-800 mt-1">{record.totalItems}</div>
          </div>

          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 text-center">
            <span className="text-xs font-bold text-emerald-700 uppercase">સાચા (આવડ્યા)</span>
            <div className="font-baloo text-3xl font-extrabold text-emerald-600 mt-1">{passedCount}</div>
          </div>

          <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 text-center">
            <span className="text-xs font-bold text-rose-700 uppercase">ખોટા / પુનરાવર્તન</span>
            <div className="font-baloo text-3xl font-extrabold text-rose-600 mt-1">{record.wrongItems.length}</div>
          </div>
        </div>

        {/* Mastered Trackers Section */}
        <div className="mb-8">
          <h3 className="font-baloo text-xl font-bold text-slate-900 mb-3 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" /> ટીક થયેલ (સિદ્ધ થયેલ) ટ્રેકર નંબર ({record.passedTrackers.length})
            </span>
          </h3>

          {record.passedTrackers.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {record.passedTrackers.map(tn => (
                <div
                  key={tn}
                  onMouseEnter={() => setHoveredTracker(tn)}
                  onMouseLeave={() => setHoveredTracker(null)}
                  className="group relative bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-2 border-emerald-300 font-baloo text-base font-extrabold px-3.5 py-1.5 rounded-xl cursor-pointer transition shadow-sm"
                >
                  ટ્રેકર {tn}
                  
                  {/* Tooltip description */}
                  {TRACKER_DESCRIPTIONS[tn] && (
                    <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-slate-900 text-white text-xs p-2.5 rounded-xl shadow-xl z-20 pointer-events-none text-center leading-normal font-normal font-sans">
                      {TRACKER_DESCRIPTIONS[tn]}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 italic p-4 bg-slate-50 rounded-xl border">
              કોઈ પણ ટ્રેકર નંબર ટીક થયો નથી.
            </p>
          )}
        </div>

        {/* Incorrect items preview */}
        {record.wrongItems.length > 0 && (
          <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0" />
              <div>
                <h4 className="font-baloo font-bold text-rose-900 text-base">
                  {record.wrongItems.length} પ્રશ્નોમાં વધુ ઉપચારાત્મક કાર્યની જરૂર છે.
                </h4>
                <p className="text-xs text-rose-700">
                  જે પ્રશ્નોમાં ભૂલ થઈ છે તે પ્રશ્નોની વિગતવાર સૂચિ જુઓ.
                </p>
              </div>
            </div>

            <button
              onClick={onViewWrongList}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow transition shrink-0 flex items-center gap-1.5"
            >
              યાદી જુઓ <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={onRestart}
          className="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-2 shadow"
        >
          <RotateCcw className="w-4 h-4 text-amber-400" /> નવું મૂલ્યાંકન શરૂ કરો
        </button>

        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-baloo font-extrabold text-base rounded-xl transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Download className="w-5 h-5" /> {isExporting ? 'PDF બની રહ્યું છે...' : 'PDF અહેવાલ ડાઉનલોડ કરો'}
        </button>
      </div>

    </div>
  );
};
