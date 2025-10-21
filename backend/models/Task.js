const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {

        type: String,
        required: [true, "title, is required"],
        trim: true


    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },

    status: {
        type: String,
        enum: ['TODO', 'DONE'],
        default: 'TODO'
    },

    linkedFile: {
        data: Buffer,
        contentType: String,
        filename: String
    },


    createdOn: {
        type: Date,
        required: true,
        default: Date.now
    },

    deadline: {
        type: Date,
        required: [true, 'Deadline is required']
    }






});



// Virtual field for displaying status dynamically
taskSchema.virtual('displayStatus').get(function () {
    const now = new Date();
    const deadline = new Date(this.deadline);

    // Set time to end of day for deadline comparison
    deadline.setHours(23, 59, 59, 999);

    // If marked as DONE
    if (this.status === 'DONE') {
        // If deadline has passed, show "Achieved"
        if (now > deadline) {
            return 'Achieved';
        }
        // If still within deadline, show "Done"
        return 'Done';
    }

    // If NOT marked as DONE and deadline has passed
    if (now > deadline) {
        return 'Failed';
    }

    // If between createdOn and deadline
    return 'In Progress';
});

taskSchema.set('toJSON', { virtuals: true });
taskSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Task', taskSchema);