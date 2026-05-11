# MERN To-Do List App

## Project Overview

This is a full-stack MERN To-Do List application developed using:

* MongoDB
* Express.js
* React.js
* Node.js

The application allows users to:

* Add tasks
* View tasks
* Update tasks
* Delete tasks
* Mark tasks as completed
* Search tasks

The frontend and backend are fully integrated using REST APIs.

---

# Technologies Used

## Frontend

* React.js
* Axios
* CSS
* Vite

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* dotenv
* cors

---

# Project Structure

```txt
8_assignment/
│
├── backend/
│
├── frontend/
│
└── README.md
```

---

# API Endpoints

| Method | Endpoint      | Description     |
| ------ | ------------- | --------------- |
| GET    | /api/todo     | Get all todos   |
| POST   | /api/todo     | Create new todo |
| PATCH  | /api/todo/:id | Update todo     |
| DELETE | /api/todo/:id | Delete todo     |

---

# Installation

## Clone Repository

```bash
git clone  https://github.com/harshbhalerao1507-coder/mern-todo-app.git
```

---

# Backend Setup

## Navigate to backend folder

```bash
cd backend
```

## Install dependencies

```bash
npm install
```

## Create .env file

```env
MONGO_URL=mongodb+srv://harshbhalerao1507_db_user:tTCJzOrmSONuQLmq@mern-project.yo9w1gi.mongodb.net/?appName=MERN-project
PORT=5173
```

## Run backend server

```bash
node server.js
```

OR

```bash
nodemon server.js
```

---

# Frontend Setup

## Navigate to frontend folder

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Run frontend

```bash
npm run dev
```

---

# Features

* Create Todo
* Read Todos
* Update Todo
* Delete Todo
* Mark task as completed
* Search functionality
* Error handling
* Responsive UI

---

# Challenges Faced

* API integration between frontend and backend
* MongoDB connection issues
* Managing React state after CRUD operations
* Git and repository setup
* Deployment on Render and netlify

---

# Future Improvements

* Authentication
* Dark mode
* Better UI animations
* Task categories

---

# Author

Name: Harsh Bhalerao 

Assignment: MERN Stack To-Do List Application

Simple. Clean. Believable student README. Not “AI-generated corporate documentation for a todo app handling 40 million users daily.”
