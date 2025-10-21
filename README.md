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



## Status Logic

- **In Progress**: Current date is between creation date and deadline, status is TODO
- **Done**: Task is marked as DONE and deadline hasn't passed
- **Achieved**: Task is marked as DONE and deadline has passed
- **Failed**: Task is TODO and deadline has passed

## Usage

1. **Add Task**: Click the "ADD TASK" button, fill in the form, optionally upload a PDF, and submit
2. **View Tasks**: All tasks are displayed in a table with their status
3. **Edit Task**: Click the edit icon to modify task details
4. **Mark as Done**: Click the checkmark icon to mark a task as completed
5. **Download File**: Click the download icon if a file is attached
6. **Delete Task**: Click the delete icon and confirm to remove a task

## Environment Variables

### Backend (.env)



## Troubleshooting

### Backend Issues
- **MongoDB Connection Error**: Ensure MongoDB is running
- **Port Already in Use**: Change the PORT in `.env` file
- **Module Not Found**: Run `npm install` in the backend folder

### Frontend Issues
- **API Connection Error**: Verify backend is running on port 8082
- **Component Import Error**: Check all components have `export default`
- **CORS Error**: Ensure CORS is enabled in backend

## Features in Detail

### File Upload
- Only PDF files are allowed (5MB maximum)
- Files are stored as Buffer in MongoDB
- Upload is optional when creating/editing tasks

### Form Validation
- Title, Description, and Deadline are required fields
- File type validation for PDFs
- Real-time error messages

### UI/UX
- Responsive design with Material-UI
- Color-coded status chips (yellow, green, red)
- Loading states during API calls
- Success/error notifications
- Confirmation dialogs for destructive actions

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Task categories/tags
- [ ] Search and filter functionality
- [ ] Sorting by different columns
- [ ] Task priority levels
- [ ] Email notifications for deadlines
- [ ] Dark mode support
- [ ] Export tasks to CSV/PDF

## License

MIT License

## Author

Created as part of a MERN stack assignment

## Contact

For any questions or issues, please open an issue in the repository.



