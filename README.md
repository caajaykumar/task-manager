# Task Manager Application

A full-stack Task Manager application built with the MERN stack (MongoDB, Express.js, React, Node.js) and Material-UI components.

## Features

- ✅ **Full CRUD Operations** - Create, Read, Update, and Delete tasks
- 📁 **PDF File Upload** - Attach PDF files to tasks (optional)
- 📊 **Dynamic Status Rendering** - Tasks display as "In Progress", "Done", "Achieved", or "Failed" based on deadline and completion
- 🎨 **Material-UI Design** - Modern, responsive UI with MUI components
- 📥 **File Download** - Download attached PDF files
- ✏️ **Edit Tasks** - Update task details and deadlines
- 🗑️ **Delete Tasks** - Remove tasks with confirmation
- ✔️ **Mark as Done** - Quickly mark tasks as completed

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Multer** - File upload middleware
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Material-UI (MUI)** - Component library
- **Axios** - HTTP client
- **React Hooks** - State management

## Project Structure

task-manager/
├── backend/
│ ├── controllers/
│ │ └── taskController.js
│ ├── models/
│ │ └── Task.js
│ ├── routes/
│ │ └── taskRoutes.js
│ ├── services/
│ │ └── multerConfig.js
│ ├── index.js
│ ├── package.json
│ └── .env
├── frontend/
│ ├── public/
│ ├── src/
│ │ ├── components/
│ │ │ ├── AddTaskModal.jsx
│ │ │ ├── EditTaskModal.jsx
│ │ │ └── TaskTable.jsx
│ │ ├── services/
│ │ │ └── api.js
│ │ ├── App.js
│ │ ├── App.css
│ │ └── index.js
│ └── package.json
├── .gitignore
└── README.md



## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend folder:



2. Install dependencies:

3. Create a `.env` file in the backend folder:

4. Start the backend server:

The backend will run on `http://localhost:8082`

### Frontend Setup

1. Navigate to the frontend folder:

2. Install dependencies:
3. Start the React development server:


The frontend will run on `http://localhost:3000`

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task (with optional file upload)
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/tasks/:id/download` - Download task file
- `GET /api/tasks/:id/hasfile` - Check if task has file

## Database Schema

### Task Model



