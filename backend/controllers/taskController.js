const Task = require("../models/Task");

// Get all tasks

exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find()
            .select('-linkedFile.data')
            .sort({ createdOn: -1 });

        const tasksWithStatus = tasks.map(task => ({
            ...task.toObject(),
            displayStatus: task.displayStatus
        }));

        res.json(tasksWithStatus);
    } catch (err) {
        res.status(500).json({
            message: 'Error fetching tasks',
            error: err.message
        });
    }
};


// Get single task


exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id).select('-linkedFile.data');

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json({
            ...task.toObject(),
            displayStatus: task.displayStatus
        });
    } catch (err) {
        res.status(500).json({
            message: 'Error fetching task',
            error: err.message
        });
    }
};


// Create new task


exports.createTask = async (req, res) => {
    try {
        const { title, description, deadline, status } = req.body;

        if (!title || !description || !deadline) {
            return res.status(400).json({
                message: 'Title, description, and deadline are required'
            });
        }

        const taskData = {
            title,
            description,
            deadline,
            status: status || 'TODO'
        };

        // Add file if uploaded
        if (req.file) {
            taskData.linkedFile = {
                data: req.file.buffer,
                contentType: req.file.mimetype,
                filename: req.file.originalname
            };
        }

        const task = new Task(taskData);
        const savedTask = await task.save();

        const taskResponse = savedTask.toObject();
        delete taskResponse.linkedFile?.data;

        res.status(201).json({
            ...taskResponse,
            displayStatus: savedTask.displayStatus
        });
    } catch (err) {
        res.status(400).json({
            message: 'Error creating task',
            error: err.message
        });
    }
};


// Update task
exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        if (req.body.title) task.title = req.body.title;
        if (req.body.description) task.description = req.body.description;
        if (req.body.deadline) task.deadline = req.body.deadline;
        if (req.body.status) task.status = req.body.status;

        if (req.file) {
            task.linkedFile = {
                data: req.file.buffer,
                contentType: req.file.mimetype,
                filename: req.file.originalname
            };
        }

        const updatedTask = await task.save();

        const taskResponse = updatedTask.toObject();
        delete taskResponse.linkedFile?.data;

        res.json({
            ...taskResponse,
            displayStatus: updatedTask.displayStatus
        });
    } catch (err) {
        res.status(400).json({
            message: 'Error updating task',
            error: err.message
        });
    }
};


// Delete task
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await task.deleteOne();
        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({
            message: 'Error deleting task',
            error: err.message
        });
    }
};


// Download file
exports.downloadFile = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task || !task.linkedFile || !task.linkedFile.data) {
            return res.status(404).json({ message: 'File not found' });
        }

        res.set({
            'Content-Type': task.linkedFile.contentType,
            'Content-Disposition': `attachment; filename="${task.linkedFile.filename}"`
        });

        res.send(task.linkedFile.data);
    } catch (err) {
        res.status(500).json({
            message: 'Error downloading file',
            error: err.message
        });
    }
};


// Check if task has file
exports.checkFile = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id).select('linkedFile.filename');

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json({
            hasFile: !!(task.linkedFile && task.linkedFile.filename),
            filename: task.linkedFile?.filename || null
        });
    } catch (err) {
        res.status(500).json({
            message: 'Error checking file',
            error: err.message
        });
    }
};






