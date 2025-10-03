# Quiz Builder - Bookipi Client

A comprehensive quiz creation application built with Next.js 15, TypeScript, and Tailwind CSS. Create interactive quizzes with multiple question types, code snippets, and flexible answer formats.

## Features

- **Multiple Question Types**: Support for Multiple Choice and Short Answer questions
- **Code Snippets**: Include optional code snippets with questions for programming quizzes
- **Flexible Answer Matching**: Case-insensitive string matching for short answers
- **Multiple Correct Answers**: Support for multiple acceptable answers per question
- **Drag & Drop**: Easy question reordering with move up/down controls
- **Real-time Validation**: Comprehensive form validation with user-friendly error messages
- **API Integration**: Save quizzes to your backend API with proper error handling
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bookipi/client
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and configure your API endpoint:
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
app/
├── layout.tsx              # Root layout with metadata
├── page.tsx                # Homepage with feature overview
└── quizzes/
    ├── page.tsx            # Quiz listing and management
    └── builder/
        └── page.tsx        # Quiz creation interface

components/
└── QuestionBuilder.tsx     # Reusable question builder component

types/
└── quiz.ts                 # TypeScript interfaces and types

utils/
└── validation.ts           # Form validation utilities

services/
└── quizApi.ts              # API service layer with mock implementation
```

## Usage

### Creating a Quiz

1. Navigate to `/quizzes/builder` or click "Create New Quiz"
2. Fill in the quiz title and description
3. Add questions using the "Add Question" button
4. For each question:
   - Choose question type (Multiple Choice or Short Answer)
   - Enter the question prompt
   - Optionally add a code snippet
   - Configure answers based on question type:
     - **Multiple Choice**: Add choices and select the correct one
     - **Short Answer**: Add one or more acceptable answers (case-insensitive)
5. Use validation feedback to fix any errors
6. Save the quiz

### Question Types

#### Multiple Choice
- Minimum 2 choices required
- Single correct answer
- All choices must be unique
- Radio button selection for correct answer

#### Short Answer
- Case-insensitive string matching
- Support for multiple acceptable answers
- Flexible answer variations (e.g., "JS", "JavaScript", "js")

### API Integration

The application includes a service layer (`services/quizApi.ts`) that handles:
- Quiz creation and updates
- Error handling and validation
- Mock implementation for development
- Production API integration

#### Development Mode
Uses mock API responses for testing without a backend.

#### Production Mode
Configure `NEXT_PUBLIC_API_URL` to your actual API endpoint.

Expected API endpoints:
- `POST /api/quizzes` - Create a new quiz
- `GET /api/quizzes` - List all quizzes
- `GET /api/quizzes/:id` - Get a specific quiz
- `PUT /api/quizzes/:id` - Update a quiz
- `DELETE /api/quizzes/:id` - Delete a quiz

## Type Safety

The application uses comprehensive TypeScript interfaces:

- `Quiz` - Complete quiz structure
- `Question` - Union type for all question types
- `MultipleChoiceQuestion` - Multiple choice specific fields
- `ShortAnswerQuestion` - Short answer specific fields
- `FormErrors` - Validation error structure
- `ApiResponse<T>` - Standardized API response format

## Validation

Comprehensive validation includes:
- Required fields validation
- Minimum length requirements
- Unique choices/answers validation
- Question-specific validation rules
- Real-time error feedback

## Styling

Uses Tailwind CSS 4 for:
- Responsive design
- Professional UI components
- Consistent color scheme
- Hover and focus states
- Loading and error states

## Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Adding New Question Types

1. Extend the `Question` union type in `types/quiz.ts`
2. Add validation logic in `utils/validation.ts`
3. Update the `QuestionBuilder` component
4. Add API serialization logic if needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

[Add your license information here]
