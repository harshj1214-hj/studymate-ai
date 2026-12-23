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
| Backend | Node.js and Express.js |
| Database | MongoDB |
| Authentication | JSON Web Token (JWT) |
| AI Integration | Gemini API |
| Deployment | Render |

## Project Structure

The project is planned to use the following structure:

```text
studymate-ai/
├── frontend/       # React.js user interface
├── backend/        # Node.js and Express.js API
├── .gitignore
└── README.md
```

Additional folders and files may be added as development progresses.

## Getting Started

### Prerequisites

Install the following before starting development:

- Node.js (LTS version recommended)
- npm (included with Node.js)
- Git

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/harshj1214-hj/studymate-ai.git
   ```

2. Move into the project directory:

   ```bash
   cd studymate-ai
   ```

3. Install dependencies separately after the frontend and backend have been created:

   ```bash
   cd frontend
   npm install
   ```

   ```bash
   cd ../backend
   npm install
   ```

4. Add the required environment variables in local `.env` files. Do not commit API keys, database credentials or JWT secrets. Use `.env.example` files to document the variable names without including real secret values.

5. Start the frontend and backend using the scripts defined in their respective `package.json` files.

> **Current status:** Project brief prepared. Repository and application setup are in progress. The commands above are the planned setup steps and will work once the corresponding frontend and backend projects have been created.

## Environment Variables

The application may require environment variables for database access, authentication and the Gemini API. Add the actual variable names to `.env.example` files when the backend configuration is implemented. Keep real values in local `.env` files only.

## Deployment Plan

The planned deployment platform is Render:

- Frontend: Render Static Site
- Backend: Render Web Service

Deployment settings will be added after the application is developed and tested.

## Project Goal

The goal of StudyMate AI is to make academic planning more organised and provide students with accessible AI-based learning support.

## Author

**Harsh Jain**

GitHub: [harshj1214-hj](https://github.com/harshj1214-hj)

