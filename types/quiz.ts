
export interface Question {
  id: number;
  quizId: number;
  type: 'mcq' | 'short';
  prompt: string;
  options: string[];
  correctAnswer: string; // index in options
  position: number;
}

// Quiz interface
export interface Quiz {
  id?: string; // Optional for new quizzes
  title: string;
  description: string;
  questions: Question[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface QuestionResultDetail {
  questionId: number | string;
  correct: boolean;
  expected?: string | string[];
}

export interface QuizScore {
  score: number;
  details: QuestionResultDetail[];
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface QuizResponse extends ApiResponse<Quiz> {}

// Form state types
export interface QuizFormData {
  title: string;
  description: string;
  isPublished?: boolean;
}

// Question creation form data
export interface QuestionFormData {
  id?: string;
  quizId?: string;
  type?: 'mcq' | 'short';
  prompt?: string;
  options?: string[];
  correctAnswer: string;
}

export interface AnswerFormData {
  questionId?: string;
  value?: string;
  correct?: boolean;
}
