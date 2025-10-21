import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import { Add } from '@mui/icons-material';
import TaskTable from "./components/TaskTable"
import AddTaskModal from './components/AddTaskModal';
import EditTaskModal from './components/EditTaskModal';
import * as api from './services/api';

import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await api.getTasks();
      setTasks(data);
    } catch (error) {
      showSnackbar('Error fetching tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (formData) => {
    try {
      const newTask = await api.createTask(formData);
      setTasks([newTask, ...tasks]);
      showSnackbar('Task added successfully', 'success');
    } catch (error) {
      showSnackbar('Error adding task', 'error');
      throw error;
    }
  };

  const handleEditTask = async (id, formData) => {
    try {
      const updatedTask = await api.updateTask(id, formData);
      setTasks(tasks.map(task => task._id === id ? updatedTask : task));
      showSnackbar('Task updated successfully', 'success');
    } catch (error) {
      showSnackbar('Error updating task', 'error');
      throw error;
    }
  };

  const handleMarkAsDone = async (id) => {
    try {
      const formData = new FormData();
      formData.append('status', 'DONE');
      const updatedTask = await api.updateTask(id, formData);
      setTasks(tasks.map(task => task._id === id ? updatedTask : task));
      showSnackbar('Task marked as done', 'success');
    } catch (error) {
      showSnackbar('Error updating task', 'error');
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.deleteTask(id);
        setTasks(tasks.filter(task => task._id !== id));
        showSnackbar('Task deleted successfully', 'success');
      } catch (error) {
        showSnackbar('Error deleting task', 'error');
      }
    }
  };

  const handleDownloadFile = async (id, filename) => {
    try {
      const blob = await api.downloadFile(id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename || 'task-file.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      showSnackbar('File downloaded successfully', 'success');
    } catch (error) {
      showSnackbar('Error downloading file', 'error');
    }
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setEditModalOpen(true);
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 4
      }}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          Task Manager
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setAddModalOpen(true)}
          size="large"
        >
          Add Task
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TaskTable
          tasks={tasks}
          onEdit={handleEdit}
          onDelete={handleDeleteTask}
          onDownload={handleDownloadFile}
          onMarkAsDone={handleMarkAsDone}
        />
      )}

      <AddTaskModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onTaskAdded={handleAddTask}
      />

      <EditTaskModal
        open={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
        onTaskUpdated={handleEditTask}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default App;
