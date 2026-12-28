# StudyMate AI

StudyMate AI is a web-based platform designed to help college students organise their academic activities and learn more effectively with the support of artificial intelligence.

## Project Overview

Students often manage multiple subjects, assignments, examinations and deadlines at the same time. StudyMate AI aims to provide a centralised platform where students can organise their academic tasks, monitor their study progress and access AI-powered learning assistance.

## Planned Features

- **User Authentication:** Register, log in and manage a personal account.
- **Subject Management:** Add, update and organise subjects and study materials.
- **Task and Assignment Tracking:** Create tasks, set deadlines and update completion status.
- **Study Dashboard:** View upcoming deadlines, completed tasks and academic progress.
- **AI Study Assistant:** Get topic explanations, revision notes and practice quizzes based on student queries.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React.js |
| Styling | Tailwind CSS |
| Backend | Python and FastAPI |
| Database | MongoDB |
| Authentication | JSON Web Token (JWT) |
| AI Integration | Gemini API |
| File Storage | Google Drive |
| Deployment | Render |

## Project Structure

```text
studymate-ai/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── assets/
│   ├── package.json
│   └── README.md
├── backend/
│   └── README.md
├── .env.example
├── .gitignore
└── README.md
```

Additional folders and files may be added as development progresses.

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm
- Python (3.11 or later recommended)
- Git

### Repository Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/harshj1214-hj/studymate-ai.git
   ```

2. Move into the project directory:

   ```bash
   cd studymate-ai
   ```

### Frontend Setup

1. Navigate to the frontend folder:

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

4. To create a production build:

   ```bash
   npm run build
   ```

### Backend Setup

The backend will be developed using Python and FastAPI. Backend installation and execution instructions will be added when backend development begins.

## Environment Variables

The frontend currently uses:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Additional backend environment variables will be documented as backend integration progresses.

Never commit actual API keys, database credentials, JWT secrets or other sensitive information. Keep real values in local `.env` files.

## Deployment Plan

The planned deployment platform is Render:

- Frontend: Render Static Site
- Backend: Render Web Service

Deployment settings will be added after application development and testing.

## Project Goal

The goal of StudyMate AI is to make academic planning more organised and provide students with accessible AI-based learning support.

## Author

**Harsh Jain**

GitHub: [harshj1214-hj](https://github.com/harshj1214-hj)