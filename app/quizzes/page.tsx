"use client";

import QuizList from '@/components/QuizList';

export default function QuizzesPage() {

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-xl font-bold">Quiz List</h1>
      <div>
        <QuizList />
      </div>
    </div>
  )
}
