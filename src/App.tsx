import React, { useState, useEffect } from 'react';
import { AppMode, EvaluationRecord, StudentAnswersMap, WrongItem } from './types';
import { MATH_QUESTIONS } from './data/mathQuestions';
import { loadRecords, saveSingleRecord } from './utils/storage';

import { Header } from './components/Header';
import { SetupScreen } from './components/SetupScreen';
import { AssessmentCardMode } from './components/AssessmentCardMode';
import { StudentInteractiveTest } from './components/StudentInteractiveTest';
import { FullPaperView } from './components/FullPaperView';
import { ResultsSummary } from './components/ResultsSummary';
import { WrongItemsList } from './components/WrongItemsList';
import { HistoryView } from './components/HistoryView';

export default function App() {
  const [mode, setMode] = useState<AppMode>('setup');
  const [studentName, setStudentName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [date, setDate] = useState<string>(new Date().toLocaleDateString('gu-IN'));

  // Assessment state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answersMap, setAnswersMap] = useState<StudentAnswersMap>({});
  
  // Results & Records state
  const [savedRecords, setSavedRecords] = useState<EvaluationRecord[]>([]);
  const [currentRecord, setCurrentRecord] = useState<EvaluationRecord | null>(null);

  useEffect(() => {
    // Load existing records on mount
    const records = loadRecords();
    setSavedRecords(records);
  }, []);

  const handleStartCardAssessment = () => {
    setCurrentIndex(0);
    setAnswersMap({});
    setCurrentRecord(null);
    setMode('card_assessment');
  };

  const handleStartInteractiveTest = () => {
    setCurrentIndex(0);
    setAnswersMap({});
    setCurrentRecord(null);
    setMode('interactive_test');
  };

  const handleAssessmentComplete = (passedTrackers: number[], wrongItems: WrongItem[]) => {
    const totalItems = MATH_QUESTIONS.length;
    const newRecord: EvaluationRecord = {
      id: `rec_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      studentName: studentName.trim() || 'અનામી વિદ્યાર્થી',
      schoolName: schoolName.trim(),
      date: date || new Date().toLocaleDateString('gu-IN'),
      totalItems,
      passedTrackers,
      wrongItems,
      answersMap,
      timestamp: Date.now()
    };

    const updated = saveSingleRecord(newRecord);
    setSavedRecords(updated);
    setCurrentRecord(newRecord);
    setMode('results');
  };

  const handleSelectRecordFromHistory = (rec: EvaluationRecord) => {
    setCurrentRecord(rec);
    setStudentName(rec.studentName);
    setSchoolName(rec.schoolName);
    setDate(rec.date);
    setMode('results');
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswersMap({});
    setCurrentRecord(null);
    setMode('setup');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-800 flex flex-col font-sans">
      
      {/* Top Header */}
      <Header
        mode={mode}
        setMode={setMode}
        studentName={studentName}
        schoolName={schoolName}
      />

      {/* Main Container Stage */}
      <main className="flex-1 bg-slate-100">
        
        {mode === 'setup' && (
          <SetupScreen
            studentName={studentName}
            setStudentName={setStudentName}
            schoolName={schoolName}
            setSchoolName={setSchoolName}
            date={date}
            setDate={setDate}
            onStartCardAssessment={handleStartCardAssessment}
            onStartInteractiveTest={handleStartInteractiveTest}
            onViewPaper={() => setMode('full_paper')}
            onViewHistory={() => setMode('history')}
          />
        )}

        {mode === 'card_assessment' && (
          <AssessmentCardMode
            questions={MATH_QUESTIONS}
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
            answersMap={answersMap}
            setAnswersMap={setAnswersMap}
            onComplete={handleAssessmentComplete}
            studentName={studentName}
            schoolName={schoolName}
          />
        )}

        {mode === 'interactive_test' && (
          <StudentInteractiveTest
            questions={MATH_QUESTIONS}
            onComplete={handleAssessmentComplete}
            studentName={studentName}
            schoolName={schoolName}
          />
        )}

        {mode === 'full_paper' && (
          <FullPaperView
            questions={MATH_QUESTIONS}
            studentName={studentName}
            schoolName={schoolName}
            date={date}
            onBack={() => setMode('setup')}
          />
        )}

        {mode === 'results' && currentRecord && (
          <ResultsSummary
            record={currentRecord}
            onViewWrongList={() => setMode('wrong_list')}
            onRestart={handleRestart}
            onSaveRecord={(rec) => saveSingleRecord(rec)}
          />
        )}

        {mode === 'wrong_list' && currentRecord && (
          <WrongItemsList
            record={currentRecord}
            onBack={() => setMode('results')}
          />
        )}

        {mode === 'history' && (
          <HistoryView
            records={savedRecords}
            setRecords={setSavedRecords}
            onSelectRecord={handleSelectRecordFromHistory}
            onNewAssessment={handleRestart}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-4 px-4 text-center border-t border-slate-800">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>ધોરણ 5 ગણિત બેઝલાઈન સર્વે પ્રશ્નાવલી (1 થી 52 પ્રશ્નો ટ્રેકર પત્રક)</span>
          <span className="text-slate-500">પ્રાથમિક શિક્ષણ વિભાગ - ગુજરાત સરકાર સ્ટાન્ડર્ડ મોડેલ</span>
        </div>
      </footer>

    </div>
  );
}
