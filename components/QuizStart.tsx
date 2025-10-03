import React, { useEffect } from 'react';
import { useQuery, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { quizApi } from '@/services/quizApi';
import { AnswerFormData, Question } from '@/types/quiz';
import { useParams } from 'next/navigation';

// Create a client for TanStack Query
const queryClient = new QueryClient();

// A function to fetch data from an API
const fetchQuizId = async (quizId: string) => {
  const res = await quizApi.getById(quizId);
  console.log('res', res);
  return res.data;
};

function QuizStartMain() {
  const { id = '1' } = useParams<{ id: string }>();
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['quiz-id'], 
    queryFn: () => fetchQuizId(id),
  });
  const [selectedAnswer, setSelectedAnswer] = React.useState('');
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [currentQuestion, setCurrentQuestion] = React.useState<Question | null>(null);
  const [revealed, setRevealed] = React.useState(false);
  const [completedd, setCompleted] = React.useState(false);
  const [score, setScore] = React.useState<number | null>(null);
  const [answersData, setAnswersData] = React.useState<AnswerFormData[]>([]);
  const [countPaste, setCountPaste] = React.useState(0);
  const [countTabSwitch, setCountTabSwitch] = React.useState(0);

  useEffect(() => {
    setQuestionIndex(0);
    if (data?.questions && data.questions.length > 0) {
      setCurrentQuestion(data.questions[0]);
      setSelectedAnswer('');
    }
  }, [data]);

  // Cheat detection - tab switch
  useEffect(() => {
    const handleFocus = () => {
      setCountTabSwitch(prev => {
        const next = prev + 1;
        if (next >= 2) {
          console.log('You have reached the maximum tab switch limit of 2 times.');
          return prev;
        }
        console.log('countTabSwitch', next);
        console.log('Focus event', new Date().toLocaleTimeString());
        return next;
      });
    };
    const handleBlur = () => console.log('Blur event', new Date().toLocaleTimeString());

    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  if (isLoading) {
    return <div>Loading 123...</div>;
  }

  if (isError) {
    return <div>Error: {(error as Error).message}</div>;
  }

  const onRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedAnswer(e.target.value);
  }

  const onSubmitAnswer = async () => {

    let question = data?.questions[questionIndex];
    const correctAnswer = question?.correctAnswer;
    let isCorect = false;
    if (selectedAnswer.toString().toLowerCase() === correctAnswer?.toString().toLowerCase()) {
      isCorect = true;
    } else {
      isCorect = false;
    }
    setRevealed(true);

    const questionValue = {
      questionId: question?.id,
      value: selectedAnswer,
      correct: isCorect,
    } as AnswerFormData;
    
    setAnswersData(prev => ([...prev, questionValue]));

    const res = await quizApi.sendAnswer(id, questionValue);
  }

  const onNext = () => {
    setRevealed(false);
    setSelectedAnswer('');
    setQuestionIndex(prevIndex => {
      const nextIndex = prevIndex + 1;
      if (data?.questions && nextIndex < data.questions.length) {
        const question = data.questions[nextIndex];
        setCurrentQuestion(question);

        return nextIndex;
      } else {
        setCurrentQuestion(null);
        setCompleted(true);

        const corrects = answersData.filter(a => a.correct).length;
        setScore(corrects);
        
        return prevIndex; // Stay on the last question
      }
    });
  }

  const isChecked = (qid: number | undefined, opt: string): boolean => {
    return answersData.find(a=>a?.questionId === qid)?.value === opt ? true : false;
  }

  // Cheat detection - paste limit
  const onPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (countPaste >= 3) {
      e.preventDefault();
      setSelectedAnswer('');
      console.log('You have reached the maximum paste limit of 3 times.');
      return;
    }
    console.log('Paste event', new Date().toLocaleTimeString())
    setCountPaste(prev => prev + 1);
  }

  return (
    <div className="py-4 flex flex-col gap-8">
      {countTabSwitch >= 2 && (
        <div className="p-4 bg-red-200 text-red-800 border border-red-400 rounded">
          You have reached the maximum tab switch limit of 2 times. Further switching tabs will be recorded.
        </div>
      )}
      <div className="flex justify-between ">
        <div className="flex flex-col gap-4 w-1/2">
          <p>Id: {data?.id}</p>
          <p>Title: {data?.title}</p>
          <p>Description: {data?.description}</p>
        </div>
      </div>
      <hr/>
      
      {completedd ? (
        <div className="flex flex-col gap-4">
          <h1>Completed! Your score is: <strong className="text-yellow-600">{score}</strong></h1>
          {data?.questions.map((q, i) => (
            <div key={q.id} className="border p-4 rounded flex gap-16">
              <div className="flex flex-col gap-2">
                <p>Question #{i + 1}: {q.prompt}</p>
                <div className="flex gap-2">
                  {q.type === 'mcq' ? (
                    <div>
                      {q?.options?.map((opt, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input type="radio" name={`option-${q.id}`} className="mx-2 pointer-events-none opacity-50" value={opt} checked={isChecked(q.id, opt)} onChange={onRadioChange} />
                          <p>
                            {q.correctAnswer.toString().toLowerCase() === opt.toLowerCase() ? '✔' : '✖'} {opt}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div>
                      {/* <input type="text" className="border p-2 rounded" value={selectedAnswer} onChange={(e) => setSelectedAnswer(e.target.value)} /> */}
                      ✔ {q.correctAnswer}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
      <div>
        <div className="flex flex-col gap-2">
          <p>Question #{1 + questionIndex}: {currentQuestion?.prompt}</p>
          <div className="flex gap-2">
            {/* <p>Answers:</p> */}
            {currentQuestion?.type === 'mcq' ? (
              <div>
                {currentQuestion?.options?.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input type="radio" name={`option-${currentQuestion?.id}`} className="mx-2" value={opt} checked={selectedAnswer === opt} onChange={onRadioChange} disabled={revealed} />
                    <p>
                      {revealed && (<span>{currentQuestion?.correctAnswer.toString().toLowerCase() === opt.toLowerCase() ? '✔' : '✖'} </span>)}
                      {opt}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <input type="text" 
                  className="border p-2 rounded" 
                  value={selectedAnswer} 
                  onChange={(e) => setSelectedAnswer(e.target.value)} disabled={revealed} 
                  onPaste={onPaste}
                />
                {revealed && (<>
                  <span>✔</span>
                  {currentQuestion?.correctAnswer}
                </>)}
              </div>
            )}
          </div>
          {!revealed ? (
            <button
              className="mt-2 bg-green-600 text-white text-sm px-4 py-2 rounded w-32"
              onClick={onSubmitAnswer}
            >
              Submit Answer
            </button>
          ) : (
            <button
              className="mt-2 bg-blue-600 text-white text-sm px-4 py-2 rounded w-32"
              onClick={onNext}
            >
              Next Question
            </button>
          )}
        </div>
      </div>
      )}
    </div>
  );
}

function QuizStart() {
  return (
    <QueryClientProvider client={queryClient}>
      <QuizStartMain />
    </QueryClientProvider>
  );
}

export default QuizStart;