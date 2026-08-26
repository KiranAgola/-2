import React, { useState } from 'react';
import { QuestionItem, StudentAnswersMap, WrongItem } from '../types';
import { ScratchpadModal } from './ScratchpadModal';
import { Check, X, ArrowLeft, ArrowRight, Paintbrush, HelpCircle } from 'lucide-react';

interface AssessmentCardModeProps {
  questions: QuestionItem[];
  currentIndex: number;
  setCurrentIndex: (idx: number) => void;
  answersMap: StudentAnswersMap;
  setAnswersMap: React.Dispatch<React.SetStateAction<StudentAnswersMap>>;
  onComplete: (passedTrackers: number[], wrongItems: WrongItem[]) => void;
  studentName?: string;
  schoolName?: string;
}

export const AssessmentCardMode: React.FC<AssessmentCardModeProps> = ({
  questions,
  currentIndex,
  setCurrentIndex,
  answersMap,
  setAnswersMap,
  onComplete,
  studentName,
  schoolName
}) => {
  const [isScratchpadOpen, setIsScratchpadOpen] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [customNumbersInput, setCustomNumbersInput] = useState<string>('');

  const q = questions[currentIndex];
  const total = questions.length;
  const progressPercent = Math.round(((currentIndex + 1) / total) * 100);

  const currentAnswerState = answersMap[q.qNo];

  const handleMark = (isCorrect: boolean) => {
    // Record answer
    const customNumsArr = customNumbersInput ? customNumbersInput.split(',').map(s => s.trim()) : undefined;

    setAnswersMap(prev => ({
      ...prev,
      [q.qNo]: {
        isCorrect,
        customNumbers: customNumsArr,
        notes: prev[q.qNo]?.notes || ''
      }
    }));

    // Reset inline states
    setCustomNumbersInput('');
    setShowExplanation(false);

    // Advance to next question or finish
    if (currentIndex < total - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishAssessment({
        ...answersMap,
        [q.qNo]: { isCorrect, customNumbers: customNumsArr }
      });
    }
  };

  const handleSkip = () => {
    setShowExplanation(false);
    if (currentIndex < total - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishAssessment(answersMap);
    }
  };

  const finishAssessment = (finalMap: StudentAnswersMap) => {
    const passedTrackersSet = new Set<number>();
    const wrongItems: WrongItem[] = [];

    questions.forEach(item => {
      const ans = finalMap[item.qNo];
      if (ans && ans.isCorrect) {
        item.trackerNumbers.forEach(tn => passedTrackersSet.add(tn));
      } else if (ans && ans.isCorrect === false) {
        wrongItems.push({
          qNo: item.qNo,
          mainQ: item.mainQ,
          subLabel: item.subLabel,
          text: item.text,
          trackerTag: item.trackerTag,
          trackerNumbers: item.trackerNumbers,
          expectedAnswer: item.expectedAnswer
        });
      }
    });

    const passedTrackers = Array.from(passedTrackersSet).sort((a, b) => a - b);
    onComplete(passedTrackers, wrongItems);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 flex flex-col min-h-[calc(100vh-80px)]">
      
      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-6">
        <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-2">
          <span>{q.mainQ} {q.subLabel ? `\u00b7 ${q.subLabel}` : ''}</span>
          <span className="text-amber-600 font-extrabold">{currentIndex + 1} / {total} (પ્રશ્ન {q.qNo})</span>
        </div>
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-300" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Flashcard Stage */}
      <div className="flex-1 bg-white rounded-3xl p-6 sm:p-8 shadow-lg border-2 border-slate-200 flex flex-col justify-between relative overflow-hidden">
        
        {/* Badges Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="bg-slate-900 text-amber-300 text-xs font-extrabold px-3 py-1 rounded-full shadow-sm">
              {q.mainQ}
            </span>
            <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
              {q.categoryLabel}
            </span>
          </div>

          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
            {q.trackerTag}
          </span>
        </div>

        {/* Question Text */}
        <div className="my-4 text-center">
          <p className="text-sm font-semibold text-slate-500 mb-2">
            {q.mainInstruction}
          </p>
          <h3 className="font-baloo text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed">
            {q.text}
          </h3>

          {/* Special formatting: Number Reading List */}
          {q.numbersList && q.numbersList.length > 0 && (
            <div className="my-6 p-4 bg-amber-50/80 rounded-2xl border border-amber-200 flex flex-wrap justify-center gap-3">
              {q.numbersList.map((num, i) => (
                <span key={i} className="bg-white px-4 py-2 rounded-xl border border-amber-300 text-slate-900 font-baloo text-2xl font-extrabold shadow-sm">
                  {num}
                </span>
              ))}
            </div>
          )}

          {/* Underline digit indicator */}
          {q.underlineText && (
            <div className="my-3 text-sm font-bold text-amber-700 bg-amber-100/60 inline-block px-3 py-1 rounded-lg">
              🎯 {q.underlineText}
            </div>
          )}

          {/* Vertical Math Display */}
          {q.verticalMath && (
            <div className="my-6 flex justify-center">
              <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-300 font-baloo text-3xl font-black text-slate-900 min-w-[180px] shadow-inner text-right relative">
                
                {/* Carryover box */}
                {q.verticalMath.carryBoxes && (
                  <div className="flex justify-end gap-2 mb-2">
                    <div className="w-8 h-8 rounded border-2 border-dashed border-amber-400 bg-white text-xs font-semibold flex items-center justify-center text-slate-400">
                      વદ્દી
                    </div>
                  </div>
                )}

                <div className="tracking-widest">{q.verticalMath.num1}</div>
                <div className="border-b-4 border-slate-900 pb-1 flex justify-between items-center tracking-widest mt-1">
                  <span className="text-amber-600 font-extrabold text-2xl mr-4">{q.verticalMath.op}</span>
                  <span>{q.verticalMath.num2}</span>
                </div>
                <div className="pt-2 text-slate-400 text-2xl font-normal">
                  ____
                </div>
              </div>
            </div>
          )}

          {/* Custom Student Numbers input if blankNumbersInput is true */}
          {q.blankNumbersInput && (
            <div className="my-4 text-left max-w-md mx-auto bg-amber-50 p-3.5 rounded-xl border border-amber-200">
              <label className="block text-xs font-bold text-amber-900 mb-1">
                ✍️ વિદ્યાર્થીએ આપેલ 5 નવી સંખ્યાઓ લખો (વૈકલ્પિક નોંધ):
              </label>
              <input
                type="text"
                value={customNumbersInput}
                onChange={(e) => setCustomNumbersInput(e.target.value)}
                placeholder="દા.ત. 45, 78, 90, 12, 33"
                className="w-full px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-sm outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          )}

          {/* Expected Answer & Explanation Dropdown */}
          {q.expectedAnswer && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowExplanation(!showExplanation)}
                className="text-xs font-bold text-slate-500 hover:text-amber-600 inline-flex items-center gap-1 transition"
              >
                <HelpCircle className="w-3.5 h-3.5" /> {showExplanation ? "જવાબ સંતાડો" : "સાચો જવાબ અને સમજૂતી જુઓ"}
              </button>

              {showExplanation && (
                <div className="mt-2 p-3 bg-slate-100 rounded-xl text-left border border-slate-200 animate-in fade-in duration-200">
                  <div className="text-xs font-bold text-slate-800">
                    સાચો જવાબ: <span className="text-emerald-700 font-extrabold text-sm">{q.expectedAnswer}</span>
                  </div>
                  {q.explanation && (
                    <div className="text-xs text-slate-600 mt-1">
                      {q.explanation}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Action Controls */}
        <div>
          
          {/* Rough work scratchpad trigger */}
          <div className="flex justify-center mb-4">
            <button
              onClick={() => setIsScratchpadOpen(true)}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs rounded-xl border border-indigo-200 flex items-center gap-2 shadow-sm transition"
            >
              <Paintbrush className="w-4 h-4 text-indigo-600" /> ગણતરી માટે રફ પેડ ઓપન કરો
            </button>
          </div>

          {/* Evaluation Yes / No Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleMark(true)}
              className="py-4 px-4 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-baloo font-extrabold text-lg rounded-2xl shadow-lg shadow-emerald-500/20 active:scale-95 transition flex flex-col items-center justify-center gap-1"
            >
              <Check className="w-7 h-7 stroke-[3]" />
              <span>આવડે છે (✓)</span>
            </button>

            <button
              onClick={() => handleMark(false)}
              className="py-4 px-4 bg-gradient-to-br from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white font-baloo font-extrabold text-lg rounded-2xl shadow-lg shadow-rose-500/20 active:scale-95 transition flex flex-col items-center justify-center gap-1"
            >
              <X className="w-7 h-7 stroke-[3]" />
              <span>નથી આવડ્યું (✗)</span>
            </button>
          </div>

          {/* Navigation link row */}
          <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 font-bold">
            <button
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex(currentIndex - 1)}
              className="flex items-center gap-1 hover:text-slate-900 disabled:opacity-30 disabled:pointer-events-none transition"
            >
              <ArrowLeft className="w-4 h-4" /> પાછળ
            </button>

            {currentAnswerState !== undefined && (
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                currentAnswerState.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
              }`}>
                અગાઉનું પરિણામ: {currentAnswerState.isCorrect ? 'આવડે છે' : 'નથી આવડ્યું'}
              </span>
            )}

            <button
              onClick={handleSkip}
              className="flex items-center gap-1 hover:text-slate-900 transition"
            >
              છોડો <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Scratchpad Modal */}
      <ScratchpadModal
        isOpen={isScratchpadOpen}
        onClose={() => setIsScratchpadOpen(false)}
        title={`ગણતરી રફ કામ - પ્રશ્ન ${q.qNo}`}
      />

    </div>
  );
};
