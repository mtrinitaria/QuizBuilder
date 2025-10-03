# Quiz Builder (Bookipi)

Modern quiz authoring and delivery front-end built with Next.js. Create quizzes, manage questions, and run supervised attempts backed by your own API.

## Overview

This app provides a lightweight interface for building and delivering quizzes. It is powered by **Next.js 15** with the App Router, **React 19**, **TypeScript**, and the Tailwind CSS 4 design system. Persistent data and scoring are handled through a configurable REST API. The UI ships with editor tools for authors and a candidate-facing experience with live scoring and basic proctoring signals.

## Tech Stack

- Next.js 15 (App Router, Turbopack dev server)
- React 19 & TypeScript
- Tailwind CSS 4
- TanStack Query 5 for data fetching and caching
- Custom REST integration via `services/quizApi.ts`

## Features

- **Quiz catalogue** – Browse available quizzes with live data fetched from your backend.
- **Quiz creation** – Capture title and description, automatically publishing quizzes and redirecting to the editor.
- **Question editor** – Add multiple-choice or short-answer questions, define correct answers, and preview existing items.
- **Participant experience** – Run through questions with feedback, score calculation, and review of submitted answers.
- **Cheat detection** – Basic monitoring for tab switches and paste events to discourage improper behaviour.
- **Configurable API layer** – Point the client at any compatible REST service with environment variables.

## Getting Started

### Prerequisites

- Node.js **18.18+** (Next.js 15 requirement)
- npm 9+ (bundled with Node) or an alternative package manager of your choice
- A REST API that exposes the quiz endpoints described below (defaults to `http://localhost:4000/`)

### Installation

1. Clone the repository and move into the project directory.
2. Install dependencies:

	```bash
	npm install
	```

3. Provide environment variables (see below) before starting the dev server.

### Environment Variables

Create a `.env.local` file in the project root and define the following keys:

```
NEXT_PUBLIC_API_URL=http://localhost:4000/
API_TOKEN=mykhel
```

- `NEXT_PUBLIC_API_URL` – Base URL for the quiz backend (must include trailing slash).
- `API_TOKEN` – Bearer token sent on every request via the `Authorization` header.

### Run the app in development

```bash
npm run dev
```

By default, the app is available at <http://localhost:3000>. Hot reloading is provided by Turbopack.

### Build for production

```bash
npm run build
npm run start
```

`npm run build` outputs an optimised Next.js bundle, and `npm run start` serves it with Node.

## Available Scripts

| Command         | Description                                     |
|-----------------|-------------------------------------------------|
| `npm run dev`   | Start the Next.js dev server with Turbopack.     |
| `npm run build` | Create an optimised production build.            |
| `npm run start` | Serve the production bundle.                     |
| `npm run lint`  | Run ESLint using the project configuration.      |

## Project Structure

```
app/                # App Router pages and layouts
├─ page.tsx         # Landing page with primary navigation
├─ quizzes/         # Quiz list, creation, play, and edit routes
components/         # React components (QuizList, QuizEdit, QuizStart)
services/quizApi.ts # API helper wrapping fetch with auth + error handling
types/quiz.ts       # Shared TypeScript interfaces
public/             # Static assets
```

## Backend Contract

The client expects the following REST endpoints (configured via `NEXT_PUBLIC_API_URL`):

- `GET /quizzes` – Return an array of quizzes with `id`, `title`, and `description`.
- `POST /quizzes` – Create a quiz from `title`, `description`, and `isPublished`.
- `GET /quizzes/:id` – Return quiz details, including a `questions` array.
- `POST /quizzes/:id/questions` – Append a new question to the quiz.
- `POST /attempts` – Start an attempt (returns attempt ID).
- `POST /attempts/:attemptId/answer` – Submit an answer for the current question.
- `POST /attempts/:attemptId/submit` – Finalise the attempt and return a score.

Adjust the service implementation in `services/quizApi.ts` if your backend differs.

## Authoring & Play Experience

- Use **Create Quiz** to capture metadata and redirect to the quiz editor.
- In the **Edit Quiz** view, add questions, set correct answers, and review existing ones.
- The **Start Quiz** view lets participants answer questions, receive instant feedback, and see a summary with their final score.
- Tab switching more than twice or pasting answers more than three times triggers on-screen warnings.

## Troubleshooting

- Ensure the API server is running and reachable from the browser; check the console for `ApiError` messages.
- Confirm the `API_TOKEN` matches what the backend expects if you receive `401` responses.
- For CORS issues, allow the Next.js origin on your API server.

## Roadmap Ideas

- Add question reordering and deletion.
- Persist quiz drafts without publishing.
- Introduce role-based access control and authentication.
- Automate testing with Playwright or React Testing Library.

## License

This project is distributed for internal Bookipi experimentation. Update this section with the appropriate licence before sharing externally.
