export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Índice del arreglo de opciones
  explanation?: string;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  userAnswers: number[];
  score: number;
  isFinished: boolean;
}

export interface QuizResult {
  date: string;
  correct: number;
  incorrect: number;
  percentage: number;
}
