# StudyMate AI – Frontend

The frontend of StudyMate AI is developed using React.js and Tailwind CSS. It provides the user interface through which students can access academic management and learning features.

## Technology Stack

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- JavaScript

## Current Features

- Home page
- Student login page
- Student registration page
- Student dashboard
- Subject dashboard
- Assignment management interface
- Navigation and reusable components

Additional frontend features will be introduced as development progresses.

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AssignmentManager.jsx
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── SubjectDashboard.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm

### Installation

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL displayed in the terminal.

### Production Build

To generate the production build:

```bash
npm run build
```

### Linting

To check the frontend code:

```bash
npm run lint
```

## Environment Variables

Create a local `.env` file in the frontend directory when required.

Current configuration:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Only public configuration values should use the `VITE_` prefix. Never store private API keys, Gemini credentials, database passwords or JWT secrets in frontend environment variables.

## Backend Integration

The frontend is planned to communicate with the Python FastAPI backend through HTTP APIs.

Backend integration will be implemented as backend development progresses.

## Project Status

The initial React frontend foundation has been implemented. The frontend production build and initial dependency security checks have been completed.

Further development and backend integration are planned for subsequent development phases.

## Parent Project

[StudyMate AI – Main Repository](https://github.com/harshj1214-hj/studymate-ai)