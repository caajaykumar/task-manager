const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const upload = require('../services/multerConfig');

// GET all tasks
router.get('/', taskController.getAllTasks);

// GET single task
router.get('/:id', taskController.getTaskById);

// POST create new task
router.post('/', upload.single('linkedFile'), taskController.createTask);

// PUT update task
router.put('/:id', upload.single('linkedFile'), taskController.updateTask);

// DELETE task
router.delete('/:id', taskController.deleteTask);

// GET download file
router.get('/:id/download', taskController.downloadFile);


// GET check if task has file
router.get('/:id/hasfile', taskController.checkFile);

module.exports = router;