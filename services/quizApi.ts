import { QuizFormData, Quiz, QuizResponse, ApiResponse, Question, QuestionFormData, AnswerFormData, QuizScore } from '@/types/quiz';

// Configuration - Update this with your actual API endpoint
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/';
const API_TOKEN = process.env.API_TOKEN || 'mykhel';

class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'ApiError';
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  console.log('apiRequest')
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${API_TOKEN}`
  };
  
  // if (API_TOKEN && !(options.headers && 'Authorization' in options.headers)) {
  //   (defaultHeaders as Record<string, string>)['Authorization'] = `Bearer ${API_TOKEN}`;
  // }

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        data.error || data.message || `HTTP ${response.status}`,
        response.status
      );
    }

    return {
      success: true,
      data: data.data || data,
      message: data.message,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        error: error.message,
      };
    }

    // Network or other errors
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred',
    };
  }
}

export async function saveQuiz(quizData: QuizFormData): Promise<QuizResponse> {
  // Transform the quiz data for API submission
  const apiQuizData: QuizFormData = {
    title: quizData.title.trim(),
    description: quizData.description.trim(),
    isPublished: quizData.isPublished,
  };

  return apiRequest<Quiz>('/quizzes', {
    method: 'POST',
    body: JSON.stringify(apiQuizData),
  });
}

export async function getQuizzes(): Promise<ApiResponse<Quiz[]>> {
  return apiRequest<Quiz[]>('/quizzes');
}

export async function getQuiz(id: string): Promise<ApiResponse<Quiz>> {
  return apiRequest<Quiz>(`/quizzes/${id}`);
}

export async function getQuestions(id: string): Promise<ApiResponse<Question>> {
  return apiRequest<Question>(`/quizzes/${id}/questions`);
}

export async function saveQuestion(id: string, questionData: QuestionFormData): Promise<ApiResponse<QuestionFormData>> {
  return apiRequest<QuestionFormData>(`/quizzes/${id}/questions`, {
    method: 'POST',
    body: JSON.stringify(questionData),
  });
}

export async function sendAnswer(id: string, answerData: AnswerFormData): Promise<any> {
  const attempt = await apiRequest<{ id: number }>(`/attempts`, {
    method: 'POST',
    body: JSON.stringify({ quizId: id }),
  });
  console.log('attempt', attempt);

  const attemptId = attempt.data?.id ?? 0;

  const answer = await apiRequest<AnswerFormData>(`/attempts/${attemptId}/answer`, {
    method: 'POST',
    body: JSON.stringify(answerData),
  });

  return await apiRequest<QuizScore>(`/attempts/${attemptId}/submit`, {
    method: 'POST',
    // body: JSON.stringify(answerData),
  });
  // return attemptId
}

export async function getScore(id: string, answerData?: AnswerFormData): Promise<ApiResponse<QuizScore>> {
  return apiRequest<QuizScore>(`/attempts/${id}/submit`, {
    method: 'POST',
    // body: JSON.stringify(answerData),
  });
}

// API selection
export const quizApi = {
  saveQuiz: saveQuiz,
  getAll: getQuizzes,
  getById: getQuiz,
  saveQuestion: saveQuestion,
  getQuestions: getQuestions,
  sendAnswer: sendAnswer,
  getScore: getScore,
};