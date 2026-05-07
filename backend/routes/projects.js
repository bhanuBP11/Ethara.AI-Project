const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { auth, authorize } = require('../middleware/auth');

// @route   POST api/projects
// @desc    Create a project (Admin only)
router.post('/', auth, authorize(['Admin']), async (req, res) => {
    const { title, description } = req.body;
    try {
        const project = new Project({ title, description, createdBy: req.user.id });
        await project.save();
        res.json(project);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET api/projects
// @desc    Get all projects
router.get('/', auth, async (req, res) => {
    try {
        const projects = await Project.find().populate('createdBy', 'name');
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
