import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    IconButton,
    Box,
    Typography
} from '@mui/material';
import { Edit, Delete, Download, CheckCircle } from '@mui/icons-material';

const TaskTable = ({ tasks, onEdit, onDelete, onDownload, onMarkAsDone }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'In Progress':
                return 'warning';
            case 'Achieved':
            case 'Done':
                return 'success';
            case 'Failed':
                return 'error';
            default:
                return 'default';
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    if (tasks.length === 0) {
        return (
            <Box
                sx={{
                    textAlign: 'center',
                    py: 8,
                    backgroundColor: '#f5f5f5',
                    borderRadius: 2
                }}
            >
                <Typography variant="h6" color="text.secondary">
                    No tasks found
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Click "Add Task" to create your first task
                </Typography>
            </Box>
        );
    }

    return (
        <TableContainer component={Paper} elevation={2}>
            <Table>
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableCell><strong>Title</strong></TableCell>
                        <TableCell><strong>Description</strong></TableCell>
                        <TableCell align="center"><strong>Deadline</strong></TableCell>
                        <TableCell align="center"><strong>Status</strong></TableCell>
                        <TableCell align="center"><strong>Actions</strong></TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {tasks.map((task) => (
                        <TableRow key={task._id} hover>
                            <TableCell>{task.title}</TableCell>
                            <TableCell>
                                <Typography variant="body2" sx={{ maxWidth: 300 }}>
                                    {task.description}
                                </Typography>
                            </TableCell>
                            <TableCell align="center">
                                {formatDate(task.deadline)}
                            </TableCell>
                            <TableCell align="center">
                                <Chip
                                    label={task.displayStatus}
                                    color={getStatusColor(task.displayStatus)}
                                    size="small"
                                />
                            </TableCell>
                            <TableCell align="center">
                                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                                    {task.status !== 'DONE' && task.displayStatus !== 'Failed' && (
                                        <IconButton
                                            size="small"
                                            color="success"
                                            onClick={() => onMarkAsDone(task._id)}
                                            title="Mark as Done"
                                        >
                                            <CheckCircle />
                                        </IconButton>
                                    )}

                                    {task.linkedFile?.filename && (
                                        <IconButton
                                            size="small"
                                            color="primary"
                                            onClick={() => onDownload(task._id, task.linkedFile.filename)}
                                            title="Download File"
                                        >
                                            <Download />
                                        </IconButton>
                                    )}

                                    <IconButton
                                        size="small"
                                        color="primary"
                                        onClick={() => onEdit(task)}
                                        title="Edit"
                                    >
                                        <Edit />
                                    </IconButton>

                                    <IconButton
                                        size="small"
                                        color="error"
                                        onClick={() => onDelete(task._id)}
                                        title="Delete"
                                    >
                                        <Delete />
                                    </IconButton>
                                </Box>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default TaskTable;
