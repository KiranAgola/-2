import React, { useState } from 'react';
import { EvaluationRecord } from '../types';
import { deleteRecord, exportBackupJSON } from '../utils/storage';
import { History, Search, Trash2, Eye, Download, User, Building, Calendar, Award } from 'lucide-react';

interface HistoryViewProps {
  records: EvaluationRecord[];
  setRecords: React.Dispatch<React.SetStateAction<EvaluationRecord[]>>;
  onSelectRecord: (rec: EvaluationRecord) => void;
  onNewAssessment: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  records,
  setRecords,
  onSelectRecord,
  onNewAssessment
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('શું તમે આ મૂલ્યાંકન રેકોર્ડ ડિલીટ કરવા માંગો છો?')) {
      const updated = deleteRecord(id);
      setRecords(updated);
    }
  };

  const filtered = records.filter(r => 
    (r.studentName && r.studentName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (r.schoolName && r.schoolName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (r.date && r.date.includes(searchTerm))
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-baloo text-2xl font-bold text-amber-300 flex items-center gap-2">
            <History className="w-6 h-6" /> પાછલા મૂલ્યાંકન અહેવાલ (ઈતિહાસ)
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            અહીં અગાઉ સાચવેલા તમામ વિદ્યાર્થીઓના મૂલ્યાંકન રેકોર્ડની યાદી છે.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportBackupJSON}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center gap-1.5 transition"
          >
            <Download className="w-4 h-4 text-amber-400" /> બૅકઅપ ડાઉનલોડ
          </button>

          <button
            onClick={onNewAssessment}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition shadow"
          >
            + નવું મૂલ્યાંકન
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="વિદ્યાર્થી અથવા શાળાના નામથી શોધો..."
          className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none text-sm transition shadow-sm"
        />
      </div>

      {/* Records List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm">
          <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-baloo text-lg font-bold text-slate-700 mb-1">
            કોઈ પણ મૂલ્યાંકન અહેવાલ મળ્યો નથી.
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            નવા વિદ્યાર્થીનું મૂલ્યાંકન પૂર્ણ કર્યા બાદ અહેવાલ આપમેળે સાચવવામાં આવે છે.
          </p>
          <button
            onClick={onNewAssessment}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition shadow inline-flex items-center gap-2"
          >
            નવું મૂલ્યાંકન શરૂ કરો
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(rec => {
            const passedCount = rec.totalItems - rec.wrongItems.length;
            return (
              <div
                key={rec.id}
                onClick={() => onSelectRecord(rec)}
                className="group bg-white hover:bg-slate-50 rounded-2xl p-5 border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-baloo font-bold text-lg shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-baloo text-lg font-bold text-slate-900 group-hover:text-amber-700 transition">
                      {rec.studentName || 'અનામી વિદ્યાર્થી'}
                    </h4>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1 font-semibold">
                      {rec.schoolName && <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5" /> {rec.schoolName}</span>}
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {rec.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 justify-between sm:justify-end">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                      ✓ સાચા: {passedCount}
                    </span>
                    <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full">
                      ✗ ખોટા: {rec.wrongItems.length}
                    </span>
                    <span className="bg-indigo-100 text-indigo-900 px-3 py-1 rounded-full">
                      ટ્રેકર્સ: {rec.passedTrackers.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onSelectRecord(rec)}
                      className="p-2 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-white transition"
                      title="અહેવાલ જુઓ"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, rec.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-white transition"
                      title="ડિલીટ કરો"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
