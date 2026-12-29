# InterviewIQ

## Overview

InterviewIQ is a full-stack web application designed to help users prepare for technical interviews. It provides features like question practice, progress tracking, and possibly resume/report generation.

## Tech Stack

### Frontend (Client)

* React (Vite)
* Redux Toolkit
* Tailwind CSS
* Axios
* Firebase (for authentication/storage)
* jsPDF (for report generation)

### Backend (Server)

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* Multer (file uploads)

## Features

* User authentication (login/signup)
* Practice interview questions
* Track progress and performance
* Generate PDF reports
* Upload and process files (e.g., resumes)

## Project Structure

```
3.interviewIQ/
├── client/   # Frontend (React + Vite)
├── server/   # Backend (Node + Express)
```

## Installation

### 1. Clone the repository

```
git clone <your-repo-link>
cd interviewIQ
```

### 2. Setup Backend

```
cd server
npm install
```

Create a `.env` file in the server folder with:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```
npm run dev
```

### 3. Setup Frontend

```
cd client
npm install
```

Run frontend:

```
npm run dev
```

## Usage

1. Start the backend server
2. Start the frontend
3. Open browser at `http://localhost:5173`

## API Endpoints (Example)

* `POST /api/auth/register` - Register user
* `POST /api/auth/login` - Login user
* `GET /api/questions` - Fetch interview questions
* `POST /api/results` - Save user results

## Future Improvements

* AI-based question generation
* Mock interview simulation
* Real-time feedback
* Leaderboard system

## Author
Monica Preethi
Krishnan Neerajaa

## License

This project is licensed under the ISC License.
