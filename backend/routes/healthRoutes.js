const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const HealthData = require('../models/HealthData');
const { protect } = require('../middleware/authMiddleware');

// @desc    Get user health data
// @route   GET /api/health
// @access  Private
router.get('/', protect, asyncHandler(async (req, res) => {
    const data = await HealthData.find({ user: req.user._id }).sort({ date: -1 });
    res.json(data);
}));

// @desc    Add new health data (Sync Device)
// @route   POST /api/health
// @access  Private
router.post('/', protect, asyncHandler(async (req, res) => {
    const { heartRate, steps, sleepHours, activityLevel, cognitiveIndex, speechScore } = req.body;

    const data = await HealthData.create({
        user: req.user._id,
        heartRate,
        steps,
        sleepHours,
        activityLevel,
        cognitiveIndex: cognitiveIndex || 0,
        speechScore: speechScore || 0,
    });

    // Simple alert logic
    let alert = null;
    if (heartRate > 100 || heartRate < 50) {
        alert = "Abnormal Heart Rate Detected!";
    }
    if (steps < 3000) {
        alert = (alert ? alert + " " : "") + "Low Activity Level today.";
    }

    res.status(201).json({ data, alert });
}));

module.exports = router;
