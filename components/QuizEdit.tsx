import React from 'react';
import { useQuery, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { quizApi } from '@/services/quizApi';
import { QuestionFormData } from '@/types/quiz';
import { useParams } from 'next/navigation';
import Link from 'next/link';

// Create a client for TanStack Query
const queryClient = new QueryClient();

// A function to fetch data from an API
const fetchQuizId = async (quizId: string) => {
  const res = await quizApi.getById(quizId);
  console.log('res', res);
  return res.data;
};

// A React component that uses the useQuery hook
function QuizEditMain() {
  const { id = '1' } = useParams<{ id: string }>();
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['quiz-list'], 
    queryFn: () => fetchQuizId(id),
  });
  const typeRef = React.useRef<HTMLSelectElement>(null);
  const promptRef = React.useRef<HTMLInputElement>(null);
  const option1Ref = React.useRef<HTMLInputElement>(null);
  const option2Ref = React.useRef<HTMLInputElement>(null);
  // const correctRef = React.useRef<HTMLInputElement>(null);
  const [typeValue, setTypeValue] = React.useState('mcq');
  // const [correctValue, setCorrectValue] = React.useState('');
  const [selectedAnswer, setSelectedAnswer] = React.useState('');

  if (isLoading) {
    return <div>Loading 123...</div>;
  }

  if (isError) {
    return <div>Error: {(error as Error).message}</div>;
  }

  const addQuestion = async () => {
    const opt1 = option1Ref.current?.value ?? '';
    const opt2 = option2Ref.current?.value ?? '';
    const correctValue = selectedAnswer === 'option1' ? opt1 : opt2;
    const payload = {
      type: typeRef.current?.value,
      prompt: promptRef.current?.value,
      options: [opt1, opt2],
      correctAnswer: correctValue.toString(),
    } as QuestionFormData;
    const res = await quizApi.saveQuestion(id, payload);
    console.log('res', res);
    refetch();
  }

  const setType = () => {
    console.log('Type changed to', typeRef.current?.value);
    setTypeValue(typeRef.current?.value ?? 'mcq');
    setSelectedAnswer('option1');
  }

  const onRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // const value = correctRef.current?.value ?? '0';
    // if (value === '0') {
    //   setCorrectValue(option1Ref.current?.value ?? '');
    // } else if (value === '1') {
    //   setCorrectValue(option2Ref.current?.value ?? '');
    // }
    console.log(e.target.value);
    setSelectedAnswer(e.target.value);
  }

  return (
    <div className="py-4 flex flex-col gap-8">
      <div className="flex justify-between ">
        <div className="flex flex-col gap-4 w-1/2">
          <p>Id: 
            <Link href={`/quizzes/${data?.id}`} className="underline ml-2">
            {data?.id}
            </Link>
            </p>
          <p>Title: {data?.title}</p>
          <p>Description: {data?.description}</p>
        </div>
        <div className="flex flex-col gap-4 w-1/2">
          <select className="border p-2 rounded" ref={typeRef} onChange={setType} defaultValue="mcq">
            <option value="mcq">Multiple Choice</option>
            <option value="short">Short</option>
          </select>
          <input type="text" placeholder="Question Text" className="border p-2 rounded " ref={promptRef} />
          <div className="flex flex-col gap-4">
            <div>
              <input type="text" placeholder="Option 1" className="border p-2 rounded" ref={option1Ref} />
              <input type="radio" name="correct" className={`ml-4 ${typeValue === 'short' ? 'hidden' : ''}`} value="option1" checked={selectedAnswer === 'option1'} onChange={onRadioChange} />
            </div>
            {typeValue === 'mcq' && (<div>
              <input type="text" placeholder="Option 2" className="border p-2 rounded" ref={option2Ref} />
              <input type="radio" name="correct" className="ml-4" value="option2" checked={selectedAnswer === 'option2'} onChange={onRadioChange} />
            </div>)}
          </div>
          <button onClick={addQuestion} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-1/3">
            Add Question
          </button>
        </div>
      </div>
      <hr/>
      <div>
        {data?.questions.map((q) => (
          <div key={q.id} className="border p-4 rounded mb-4 flex gap-16">
            <div className="flex flex-col gap-2">
              <p>Question Id: {q.id}</p>
              <p>Type: {q.type}</p>
            </div>
            <div className="flex flex-col gap-2">
              <p>Prompt: {q.prompt}</p>
              <div className="flex gap-2">
                <p>Answers:</p>
                {q.type === 'mcq' ? (
                  <div>
                    {q?.options?.map((opt, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <p>
                          {q.correctAnswer.toString().toLowerCase() === opt.toLowerCase() ? '✔' : '✖'} {opt}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>✔ {q.correctAnswer}</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuizEdit() {
  return (
    <QueryClientProvider client={queryClient}>
      <QuizEditMain />
    </QueryClientProvider>
  );
}

export default QuizEdit;