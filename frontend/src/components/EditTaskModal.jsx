import React, { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    Typography,
    IconButton
} from '@mui/material';
import { Close, CloudUpload } from '@mui/icons-material';

const EditTaskModal = ({ open, onClose, task, onTaskUpdated }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        deadline: ''
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || '',
                description: task.description || '',
                deadline: task.deadline ? new Date(task.deadline).toISOString().split('T')[0] : ''
            });
        }
    }, [task]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type === 'application/pdf') {
                setSelectedFile(file);
                setError('');
            } else {
                setError('Only PDF files are allowed');
                setSelectedFile(null);
            }
        }
    };

    const handleSubmit = async () => {
        if (!formData.title || !formData.description || !formData.deadline) {
            setError('Please fill in all required fields');
            return;
        }

        setLoading(true);
        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('deadline', formData.deadline);

            if (selectedFile) {
                data.append('linkedFile', selectedFile);
            }

            await onTaskUpdated(task._id, data);
            handleClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Error updating task');
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setFormData({ title: '', description: '', deadline: '' });
        setSelectedFile(null);
        setError('');
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle>
                Edit Task
                <IconButton
                    onClick={handleClose}
                    sx={{ position: 'absolute', right: 8, top: 8 }}
                >
                    <Close />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
                    <TextField
                        label="Title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        fullWidth
                        variant="outlined"
                    />

                    <TextField
                        label="Description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        multiline
                        rows={4}
                        fullWidth
                        variant="outlined"
                    />

                    <TextField
                        label="Deadline"
                        name="deadline"
                        type="date"
                        value={formData.deadline}
                        onChange={handleChange}
                        required
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        variant="outlined"
                    />

                    <Box>
                        <input
                            accept="application/pdf"
                            style={{ display: 'none' }}
                            id="file-upload-edit"
                            type="file"
                            onChange={handleFileChange}
                        />
                        <label htmlFor="file-upload-edit">
                            <Button
                                variant="outlined"
                                component="span"
                                startIcon={<CloudUpload />}
                                fullWidth
                            >
                                {selectedFile ? selectedFile.name :
                                    task?.linkedFile?.filename ? `Current: ${task.linkedFile.filename}` :
                                        'Upload PDF (Optional)'}
                            </Button>
                        </label>
                    </Box>

                    {error && (
                        <Typography color="error" variant="body2">
                            {error}
                        </Typography>
                    )}
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
                <Button onClick={handleClose} disabled={loading}>
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    disabled={loading || !formData.title || !formData.description || !formData.deadline}
                >
                    {loading ? 'Updating...' : 'Update Task'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default EditTaskModal;
