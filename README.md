# Resume vs Job Analyzer

Next.js + TypeScript app that analyzes how well a resume matches a job description using OpenRouter GenAI.

Setup

1. Copy `.env.example` to `.env` and set `OPENROUTER_API_KEY`.
2. Install dependencies: npm install
3. Run the dev server: npm run dev

Notes
- Supports PDF and DOCX resume uploads. Uses `pdf-parse` and `mammoth` to extract text.
- API route `app/api/analyze/route.ts` receives multipart/form-data and calls OpenRouter.
