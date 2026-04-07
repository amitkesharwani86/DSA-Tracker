const express = require('express');
const { protect } = require('../middleware/auth');
const Progress = require('../models/Progress');
const Problem = require('../models/Problem');

const router = express.Router();

// @desc    Get user's progress
router.get('/', protect, async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user._id })
      .populate('problem', 'title topic difficulty')
      .sort({ createdAt: -1 });

    res.json(progress);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update/Create progress for a problem
// @route   POST /api/progress/:problemId
router.post('/:problemId', protect, async (req, res) => {
  try {
    const { status, notes } = req.body;
    const problemId = req.params.problemId;

    // Check if problem exists
    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    // Upsert progress
    const progress = await Progress.findOneAndUpdate(
      { user: req.user._id, problem: problemId },
      {
        status,
        notes,
        ...(status === 'completed' && { completedAt: new Date() })
      },
      { 
        upsert: true, 
        new: true 
      }
    ).populate('problem', 'title topic difficulty');

    res.json(progress);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get progress stats for dashboard
router.get('/stats', protect, async (req, res) => {
  try {
    const totalSolved = await Progress.countDocuments({ 
      user: req.user._id, 
      status: 'completed' 
    });

    const progressData = await Progress.aggregate([
      {
        $match: { user: req.user._id }
      },
      {
        $group: {
          _id: '$problem.topic',
          count: { $sum: 1 },
          solved: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          }
        }
      }
    ]);

    const totalProblems = await Problem.countDocuments();

    res.json({
      totalSolved,
      totalProblems,
      progressPercentage: Math.round((totalSolved / totalProblems) * 100),
      topicStats: progressData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
