import React, { useState } from 'react';
import { QuestionItem, StudentAnswersMap, WrongItem } from '../types';
import { ScratchpadModal } from './ScratchpadModal';
import { Calculator, CheckCircle2, XCircle, ArrowRight, ArrowLeft, Paintbrush, RefreshCw, Award } from 'lucide-react';

interface StudentInteractiveTestProps {
  questions: QuestionItem[];
  onComplete: (passedTrackers: number[], wrongItems: WrongItem[]) => void;
  studentName?: string;
  schoolName?: string;
}

export const StudentInteractiveTest: React.FC<StudentInteractiveTestProps> = ({
  questions,
  onComplete,
  studentName,
  schoolName
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInputs, setUserInputs] = useState<Record<number, string>>({});
  const [checkedState, setCheckedState] = useState<Record<number, { isChecked: boolean; isCorrect: boolean }>>({});
  const [isScratchpadOpen, setIsScratchpadOpen] = useState(false);

  const q = questions[currentIndex];
  const total = questions.length;
  const currentVal = userInputs[q.qNo] || '';
  const currentCheck = checkedState[q.qNo];

  const handleInputChange = (val: string) => {
    setUserInputs(prev => ({ ...prev, [q.qNo]: val }));
    // Reset checked status on edit
    setCheckedState(prev => ({
      ...prev,
      [q.qNo]: { isChecked: false, isCorrect: false }
    }));
  };

  const verifyAnswer = () => {
    if (!q.expectedAnswer) {
      // For oral reading questions, mark as checked
      setCheckedState(prev => ({
        ...prev,
        [q.qNo]: { isChecked: true, isCorrect: true }
      }));
      return;
    }

    // Clean comparison (trim, remove spaces, lowercase)
    const cleanUser = currentVal.trim().toLowerCase().replace(/\s+/g, '');
    const cleanExpected = q.expectedAnswer.trim().toLowerCase().replace(/\s+/g, '');

    // Allow partial match for Gujarati string numbers or numeric matching
    const isNumMatch = !isNaN(Number(cleanUser)) && !isNaN(Number(cleanExpected)) && Number(cleanUser) === Number(cleanExpected);
    const isTextMatch = cleanUser === cleanExpected || cleanExpected.includes(cleanUser);

    const isCorrect = isNumMatch || isTextMatch;

    setCheckedState(prev => ({
      ...prev,
      [q.qNo]: { isChecked: true, isCorrect }
    }));
  };

  const handleNext = () => {
    if (currentIndex < total - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    const passedSet = new Set<number>();
    const wrongItems: WrongItem[] = [];

    questions.forEach(item => {
      const inputVal = userInputs[item.qNo] || '';
      const checkStatus = checkedState[item.qNo];

      let isCorrect = false;
      if (checkStatus) {
        isCorrect = checkStatus.isCorrect;
      } else if (item.expectedAnswer) {
        const cleanUser = inputVal.trim().toLowerCase().replace(/\s+/g, '');
        const cleanExpected = item.expectedAnswer.trim().toLowerCase().replace(/\s+/g, '');
        isCorrect = cleanUser === cleanExpected || (!isNaN(Number(cleanUser)) && Number(cleanUser) === Number(cleanExpected));
      } else {
        isCorrect = true; // Oral / teacher evaluated
      }

      if (isCorrect) {
        item.trackerNumbers.forEach(tn => passedSet.add(tn));
      } else {
        wrongItems.push({
          qNo: item.qNo,
          mainQ: item.mainQ,
          subLabel: item.subLabel,
          text: item.text,
          trackerTag: item.trackerTag,
          trackerNumbers: item.trackerNumbers,
          expectedAnswer: item.expectedAnswer,
          studentAnswer: inputVal
        });
      }
    });

    const passedTrackers = Array.from(passedSet).sort((a, b) => a - b);
    onComplete(passedTrackers, wrongItems);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      
      {/* Test Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-lg mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-baloo text-xl font-bold text-amber-300 flex items-center gap-2">
            <Calculator className="w-5 h-5" /> ગણિત ઓનલાઈન ડિજિટલ ટેસ્ટ
          </h2>
          <p className="text-xs text-slate-300">
            પ્રશ્ન {currentIndex + 1} / {total} {studentName ? `\u00b7 વિદ્યાર્થી: ${studentName}` : ''}
          </p>
        </div>

        <button
          onClick={() => setIsScratchpadOpen(true)}
          className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition shadow"
        >
          <Paintbrush className="w-4 h-4" /> રફ પેડ
        </button>
      </div>

      {/* Main Interactive Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200">
        
        {/* Meta Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="bg-indigo-100 text-indigo-900 font-bold text-xs px-3 py-1 rounded-full">
            {q.mainQ} {q.subLabel} \u00b7 {q.categoryLabel}
          </span>
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded border">
            {q.trackerTag}
          </span>
        </div>

        {/* Question Text */}
        <div className="my-4">
          <p className="text-sm font-semibold text-slate-500 mb-1">{q.mainInstruction}</p>
          <h3 className="font-baloo text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed mb-4">
            {q.text}
          </h3>

          {/* Number Reading Cards */}
          {q.numbersList && (
            <div className="my-4 p-4 bg-amber-50 rounded-2xl border border-amber-200 flex flex-wrap justify-center gap-3">
              {q.numbersList.map((n, i) => (
                <span key={i} className="bg-white px-4 py-2 rounded-xl border border-amber-300 font-baloo text-2xl font-bold text-slate-900 shadow-sm">
                  {n}
                </span>
              ))}
            </div>
          )}

          {/* Vertical Math Problem */}
          {q.verticalMath && (
            <div className="my-6 flex justify-center">
              <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-300 font-baloo text-3xl font-black text-slate-900 min-w-[200px] text-right shadow-inner">
                {q.verticalMath.carryBoxes && (
                  <div className="text-xs text-amber-600 font-bold mb-1 text-center border-b border-amber-200 pb-1">
                    વદ્દી ખાનું
                  </div>
                )}
                <div>{q.verticalMath.num1}</div>
                <div className="border-b-4 border-slate-900 pb-1 flex justify-between items-center mt-1">
                  <span className="text-amber-600 text-2xl font-bold">{q.verticalMath.op}</span>
                  <span>{q.verticalMath.num2}</span>
                </div>
              </div>
            </div>
          )}

          {/* Interactive Answer Input */}
          {q.expectedAnswer ? (
            <div className="my-6 max-w-md mx-auto">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                તમારો જવાબ દાખલ કરો:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={currentVal}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="અહીં જવાબ લખો..."
                  onKeyDown={(e) => e.key === 'Enter' && verifyAnswer()}
                  className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none font-baloo text-lg font-bold text-slate-900"
                />
                <button
                  onClick={verifyAnswer}
                  className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition shadow"
                >
                  ચકાસો
                </button>
              </div>
            </div>
          ) : (
            <div className="my-4 p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-700">
              🗣️ આ મૌખિક વાચન / પલાખાં પ્રશ્ન છે. બોલીને વાંચ્યા પછી આગળ વધો.
            </div>
          )}

          {/* Verification Status Alert */}
          {currentCheck && currentCheck.isChecked && (
            <div className={`my-4 p-4 rounded-2xl border flex items-start gap-3 animate-in fade-in duration-200 ${
              currentCheck.isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'
            }`}>
              {currentCheck.isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="font-baloo text-lg font-bold mb-1">
                  {currentCheck.isCorrect ? "અભિનંદન! સાચો જવાબ છે! 🎉" : "ફરી પ્રયત્ન કરો અથવા સાચો જવાબ જુઓ."}
                </h4>
                {q.expectedAnswer && (
                  <p className="text-sm font-semibold">
                    સાચો જવાબ: <span className="underline">{q.expectedAnswer}</span>
                  </p>
                )}
                {q.explanation && (
                  <p className="text-xs opacity-90 mt-1">
                    સમજૂતી: {q.explanation}
                  </p>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Footer Navigation */}
        <div className="flex justify-between items-center pt-6 border-t border-slate-100">
          <button
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex(currentIndex - 1)}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5 disabled:opacity-30 transition"
          >
            <ArrowLeft className="w-4 h-4" /> અગાઉનો પ્રશ્ન
          </button>

          <button
            onClick={handleNext}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-baloo font-extrabold text-base rounded-xl shadow-lg flex items-center gap-2 transition"
          >
            {currentIndex < total - 1 ? (
              <>આગળનો પ્રશ્ન <ArrowRight className="w-5 h-5" /></>
            ) : (
              <>ટેસ્ટ સબમિટ કરો <Award className="w-5 h-5" /></>
            )}
          </button>
        </div>

      </div>

      <ScratchpadModal
        isOpen={isScratchpadOpen}
        onClose={() => setIsScratchpadOpen(false)}
        title={`ગણતરી રફ પેડ - પ્રશ્ન ${q.qNo}`}
      />

    </div>
  );
};
