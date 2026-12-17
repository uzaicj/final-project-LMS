# English LMS – Learning Management System

A full-stack English Learning Management System designed to help students learn English through structured courses, interactive lessons, vocabulary activities, and exercises.

## Project overview

English LMS is an educational web application where students can explore English courses, access lessons after signing in, complete exercises, and track their learning progress.

The platform includes public course information and private student features. Each student has an individual account and their progress is kept separate from other users.

## Features

### Public features
- Home page with an introduction to the platform.
- Course catalog.
- Course details.
- About page.
- User registration and login.

### Student features
- Protected access to lessons.
- Interactive exercises with automatic evaluation.
- Vocabulary lookup using the Free Dictionary API.
- Personal dashboard.
- Tracking of completed lessons and exercise attempts.
- Individual student progress.

## Technologies

### Frontend
- React
- TypeScript
- Vite
- React Router
- CSS

### Backend
- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Zod

### External API
- [Free Dictionary API](https://dictionaryapi.dev/)

## Project structure

```text
final-project-LMS/
├── client/
│   ├── public/
│   └── src/
├── server/
│   └── src/
├── package.json
└── README.md
```

## Getting started

### Requirements

- Node.js
- npm
- MongoDB Atlas account or a MongoDB database.

### Installation

Clone the repository:

```bash
git clone https://github.com/uzaicj/final-project-LMS.git
```

Enter the project directory:

```bash
cd final-project-LMS
```

Install frontend dependencies:

```bash
cd client
npm install
```

Install backend dependencies:

```bash
cd ../server
npm install
```

### Environment variables

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Required backend variables:

```env
PORT=3001
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Create a `.env` file inside the `client` directory with:

```env
VITE_API_URL=http://localhost:3001
```

Do not commit `.env` files or expose credentials in the repository.

### Running locally

Open two terminals from the project root.

Start the backend:

```bash
npm run dev:server
```

Start the frontend:

```bash
npm run dev:client
```

The frontend will be available at:

`http://localhost:5173`

The backend will be available at:

`http://localhost:3001`

Health check:

`http://localhost:3001/health`

## Available scripts

Run these commands from the project root.

| Command | Description |
|---|---|
| `npm run dev:client` | Start the frontend development server |
| `npm run dev:server` | Start the backend development server |
| `npm run build` | Build frontend and backend |
| `npm run build:client` | Build frontend only |
| `npm run build:server` | Build backend only |
| `npm run lint` | Run ESLint on both projects |
| `npm run lint:client` | Run frontend ESLint |
| `npm run lint:server` | Run backend ESLint |
| `npm start` | Start the backend in production |

## API overview

The backend provides endpoints for:

- User registration and authentication.
- Retrieving the authenticated user's profile.
- Listing courses and accessing lessons.
- Retrieving and creating student progress.
- Submitting exercise attempts.
- Deleting the authenticated user's progress.

Protected endpoints require a valid JWT sent through the `Authorization` header as a Bearer token.

## Security

- Passwords are hashed using bcryptjs.
- Authentication is handled with JWT.
- Protected routes require authentication.
- Student progress is associated with the authenticated user.
- Request data is validated with Zod.
- Login and registration endpoints use rate limiting.
- Correct exercise answers are not exposed through lesson responses.

## Deployment

**Frontend:** To be added after deployment.

**Backend API:** To be added after deployment.

**Database:** MongoDB Atlas.

## Author

Developed as a TripleTen Full Stack Developer final project.
