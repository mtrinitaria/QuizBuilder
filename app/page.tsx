import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto p-4 flex flex-col gap-8">
      <h1 className="text-xl font-bold">Quiz Maker</h1>
      <div className="flex flex-col gap-4">
        <Link href="/quizzes" className="underline">
          View Quizzes
        </Link>
        <Link href="/quizzes/new" className="underline">
          Create Quiz
        </Link>
      </div>
    </div>
  );
}
