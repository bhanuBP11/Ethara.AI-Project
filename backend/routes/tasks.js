const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const { auth, authorize } = require('../middleware/auth');

// @route   POST api/tasks
// @desc    Create a task (Admin only)
router.post('/', auth, authorize(['Admin']), async (req, res) => {
    const { title, description, assignedTo, projectId, dueDate } = req.body;
    try {
        const task = new Task({ title, description, assignedTo, projectId, dueDate });
        await task.save();
        res.json(task);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET api/tasks
// @desc    Get all tasks or assigned tasks
router.get('/', auth, async (req, res) => {
    try {
        let query = {};
        if (req.user.role !== 'Admin') {
            query.assignedTo = req.user.id;
        }
        const tasks = await Task.find(query)
            .populate('assignedTo', 'name')
            .populate('projectId', 'title');
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   PUT api/tasks/:id
// @desc    Update task status or details
router.put('/:id', auth, async (req, res) => {
    const { title, description, status, dueDate, assignedTo } = req.body;
    try {
        let task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        // If not admin, can only update status
        if (req.user.role !== 'Admin') {
            if (task.assignedTo.toString() !== req.user.id) {
                return res.status(403).json({ message: 'Not authorized' });
            }
            task.status = status || task.status;
        } else {
            task.title = title || task.title;
            task.description = description || task.description;
            task.status = status || task.status;
            task.dueDate = dueDate || task.dueDate;
            task.assignedTo = assignedTo || task.assignedTo;
        }

        await task.save();
        res.json(task);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   DELETE api/tasks/:id
// @desc    Delete task (Admin only)
router.delete('/:id', auth, authorize(['Admin']), async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.json({ message: 'Task deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
