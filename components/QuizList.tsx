import React, { useEffect } from 'react';
import { useQuery, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { quizApi } from '@/services/quizApi';
import Link from 'next/link';

// Create a client for TanStack Query
const queryClient = new QueryClient();

// A function to fetch data from an API
const fetchQuizList = async () => {
  const res = await quizApi.getAll();
  console.log('res', res);
  return res.data;
  // const response = await fetch('http://localhost:4000/quizzes');
  // if (!response.ok) {
  //   throw new Error('Network response was not ok');
  // }
  // return response.json();
};

// A React component that uses the useQuery hook
function QuizListMain() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['quiz-list'], 
    queryFn: fetchQuizList,  
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <ol className='list-decimal list-inside'>
        {data?.map((todo) => (
          <li key={todo.id}>
          <Link href={`/quizzes/${todo.id}`} className="underline ml-2">
            {todo.title}
          </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function QuizList() {
  return (
    <QueryClientProvider client={queryClient}>
      <QuizListMain />
    </QueryClientProvider>
  );
}

export default QuizList;