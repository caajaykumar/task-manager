const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose")

const app = express();
const PORT = 8082;
const DB_URL = "mongodb://localhost:27017/task-manager";

mongoose.connect(DB_URL)
  .then(() => console.log("✅ DB connected"))
  .catch((error) => console.log("❌ Error connecting to DB:", error));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Task Manager API is running' });
});

// Import and use task routes
const taskRoutes = require('./routes/taskRoutes');
app.use('/api/tasks', taskRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend is listening on port ${PORT}!`);
  console.log(`📍 API endpoint: http://localhost:${PORT}/api/tasks`);
});
