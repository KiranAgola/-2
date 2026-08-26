export type QuestionType = 
  | 'read_number' 
  | 'fill_blank' 
  | 'addition' 
  | 'subtraction' 
  | 'word_problem' 
  | 'oral_tables' 
  | 'multiplication' 
  | 'division'
  | 'measurement_unit';

export interface VerticalMathProblem {
  num1: string;
  num2: string;
  op: '+' | '-' | '×' | '÷';
  carryBoxes?: boolean;
  gridCols?: number;
}

export interface QuestionItem {
  id: number;
  qNo: number; // Question 1 to 52
  mainQ: string; // e.g. "પ્રશ્ન- 1"
  mainInstruction: string;
  subLabel?: string; // e.g. "(1)", "(3)"
  type: QuestionType;
  text: string;
  numbersList?: string[]; // For number reading lists like 19, 43, 29, 34, 49
  blankNumbersInput?: boolean; // For teacher to input student's 5 custom numbers
  underlineText?: string; // For place value questions, e.g. "92 માં 9 ની સ્થાનકિંમત"
  trackerTag: string; // e.g. "[ટ્રેકર વિધાન નં. 2, 3]"
  trackerNumbers: number[];
  expectedAnswer?: string;
  explanation?: string;
  verticalMath?: VerticalMathProblem;
  categoryLabel: string; // e.g. "સંખ્યા જ્ઞાન (1 થી 100)", "સરવાળા (દ્વિ-અંકી)", etc.
}

export interface WrongItem {
  qNo: number;
  mainQ: string;
  subLabel?: string;
  text: string;
  trackerTag: string;
  trackerNumbers: number[];
  expectedAnswer?: string;
  studentAnswer?: string;
}

export interface StudentAnswersMap {
  [qNo: number]: {
    isCorrect?: boolean;
    answerText?: string;
    customNumbers?: string[];
    notes?: string;
  };
}

export interface EvaluationRecord {
  id: string;
  studentName: string;
  schoolName: string;
  date: string;
  totalItems: number;
  passedTrackers: number[];
  wrongItems: WrongItem[];
  answersMap?: StudentAnswersMap;
  timestamp: number;
}

export type AppMode = 'setup' | 'card_assessment' | 'interactive_test' | 'full_paper' | 'results' | 'wrong_list' | 'history';
