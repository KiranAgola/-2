import React, { useRef, useState } from 'react';
import { WrongItem, EvaluationRecord } from '../types';
import { ArrowLeft, Download, AlertCircle, CheckCircle2 } from 'lucide-react';
import { exportElementToPDF } from '../utils/pdfExport';

interface WrongItemsListProps {
  record: EvaluationRecord;
  onBack: () => void;
}

export const WrongItemsList: React.FC<WrongItemsListProps> = ({ record, onBack }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  // Group wrong items by mainQ
  const grouped: Record<string, WrongItem[]> = {};
  record.wrongItems.forEach(item => {
    if (!grouped[item.mainQ]) grouped[item.mainQ] = [];
    grouped[item.mainQ].push(item);
  });

  const handleExportPDF = async () => {
    if (!containerRef.current) return;
    setIsExporting(true);

    try {
      const filename = `Math_Wrong_Items_${record.studentName ? record.studentName.replace(/\s+/g, '_') : 'Report'}.pdf`;
      await exportElementToPDF(containerRef.current, filename);
    } catch (err) {
      console.error('Export Error', err);
      alert('PDF બનાવવામાં સમસ્યા આવી.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-lg mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center gap-2 transition"
        >
          <ArrowLeft className="w-4 h-4" /> સારાંશ પર પાછા જાઓ
        </button>

        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow transition disabled:opacity-50"
        >
          <Download className="w-4 h-4" /> {isExporting ? 'PDF બની રહ્યું છે...' : 'PDF એક્સપોર્ટ કરો'}
        </button>
      </div>

      {/* Main List Container */}
      <div ref={containerRef} className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200">
        
        <div className="border-b pb-4 mb-6">
          <h2 className="font-baloo text-2xl font-bold text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-rose-600" /> ખોટા પડેલા પ્રશ્નોની યાદી (ઉપચારાત્મક કાર્ય)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            વિદ્યાર્થી: <span className="font-bold text-slate-800">{record.studentName || 'અનામી'}</span> | શાળા: <span className="font-bold text-slate-800">{record.schoolName || '-'}</span> | તારીખ: {record.date}
          </p>
        </div>

        {record.wrongItems.length === 0 ? (
          <div className="text-center py-12 bg-emerald-50 rounded-2xl border border-emerald-200">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
            <h3 className="font-baloo text-xl font-bold text-emerald-900">
              અભિનંદન! વિદ્યાર્થીના તમામ પ્રશ્નો સાચા છે!
            </h3>
            <p className="text-xs text-emerald-700 mt-1">કોઈ ખોટા પ્રશ્નો નથી.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.keys(grouped).map(mainQKey => (
              <div key={mainQKey} className="border-l-4 border-rose-500 pl-4">
                <h3 className="font-baloo text-lg font-bold text-slate-900 mb-3 bg-slate-100 px-3 py-1 rounded-r-lg inline-block">
                  {mainQKey}
                </h3>

                <div className="space-y-3">
                  {grouped[mainQKey].map((item, idx) => (
                    <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-extrabold text-slate-700 text-xs">
                          પ્રશ્ન નં. {item.qNo} {item.subLabel ? `(${item.subLabel})` : ''}
                        </span>
                        <span className="text-xs bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded">
                          {item.trackerTag}
                        </span>
                      </div>

                      <p className="font-baloo text-base font-bold text-slate-900 mb-2">
                        {item.text}
                      </p>

                      {item.expectedAnswer && (
                        <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 p-2 rounded border border-emerald-200">
                          સાચો અપેક્ષિત જવાબ: <span className="font-bold">{item.expectedAnswer}</span>
                        </div>
                      )}

                      {item.studentAnswer && (
                        <div className="text-xs font-semibold text-rose-700 bg-rose-50 p-2 rounded border border-rose-200 mt-1">
                          વિદ્યાર્થીનો જવાબ: <span className="font-bold">{item.studentAnswer}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};
