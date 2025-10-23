# Resume Score Analyzer - Client

A Next.js application for uploading and analyzing resumes with AI-powered scoring.

## Features

- **Resume Upload**: Upload multiple PDF resumes
- **Skill Analysis**: Select specific skills to analyze
- **AI Scoring**: Get detailed scores (0-100) for each skill
- **Modern UI**: Built with Tailwind CSS and responsive design
- **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React 19** - Latest React features

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Integration

The client connects to the backend server running on port 3000. Make sure your server is running before using the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── globals.css     # Global styles with Tailwind
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
└── components/         # React components
    ├── ResumeUploader.tsx
    └── ResumeScores.tsx
```

## Environment Variables

Create a `.env.local` file with:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```
