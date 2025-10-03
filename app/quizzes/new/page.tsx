"use client";

import { useState } from 'react';
import { QuizFormData } from '@/types/quiz';
import { quizApi } from '@/services/quizApi';

export default function QuizBuilder() {
  const [quiz, setQuiz] = useState<QuizFormData>({
    title: '',
    description: '',
    isPublished: true,
  });

  const updateQuizField = (field: 'title' | 'description', value: string) => {
    setQuiz(prev => ({ ...prev, [field]: value, isPublished: true }));
  };

  const saveQuiz = async () => {
    try {
      const response = await quizApi.saveQuiz(quiz);
      console.log('response', response)
      if (response.success) {
        const quizId = response.data?.id;
        if (quizId) {
          window.location.href = `/quizzes/${quizId}/edit`;
        }
      } else {
        console.log('Failed to save quiz');
      }
    } catch (error) {
      console.log('error', error)
    }
  };

  return (
    <div className="container mx-auto p-4 flex flex-col gap-8">
      <h1 className="text-xl font-bold">Create New Quiz</h1>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Quiz Title"
          value={quiz.title}
          onChange={(e) => updateQuizField('title', e.target.value)}
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Quiz Description"
          value={quiz.description}
          onChange={(e) => updateQuizField('description', e.target.value)}
          className="border p-2 rounded"
        />
        {/* Future: Add question management UI here */}
        <button
          onClick={saveQuiz}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Save Quiz
        </button>
      </div>
    </div>
  );
}