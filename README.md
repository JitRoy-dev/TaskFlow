# TaskFlow

A modern Kanban board application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- Create and manage multiple boards
- Drag and drop cards between lists
- User authentication and authorization
- Real-time updates
- Responsive design

## Tech Stack

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing

### Frontend
- React 19 with Vite
- Redux Toolkit for state management
- React Router for navigation
- React Beautiful DnD for drag and drop
- Axios for API calls

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd taskflow
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Set up environment variables
Create a `.env` file in the backend directory:
```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_jwt_secret_here
```

5. Start the development servers

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- POST `/api/users/register` - Register a new user
- POST `/api/users/login` - Login user

### Boards
- GET `/api/boards` - Get all boards for user
- POST `/api/boards` - Create new board
- GET `/api/boards/:id` - Get single board

### Lists
- POST `/api/lists` - Create new list
- PUT `/api/lists/:id` - Update list

### Cards
- POST `/api/cards` - Create new card
- PUT `/api/cards/:id` - Update card

## Project Structure

```
taskflow/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
└── frontend/
    ├── public/
    └── src/
        ├── components/
        ├── pages/
        ├── redux/
        └── services/
```
