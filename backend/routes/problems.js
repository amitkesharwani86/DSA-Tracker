const express = require('express');
const Problem = require('../models/Problem');

const router = express.Router();

// Sample problems data for seeding
const sampleProblems = [
  {
    title: 'Two Sum',
    topic: 'Array',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/two-sum/'
  },
  {
    title: 'Longest Substring Without Repeating Characters',
    topic: 'String',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/'
  },
  {
    title: 'Container With Most Water',
    topic: 'Array',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/container-with-most-water/'
  },
  {
    title: 'Merge Two Sorted Lists',
    topic: 'Linked List',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/merge-two-sorted-lists/'
  },
  // Add more... (will expand in production)
  {
    title: 'Invert Binary Tree',
    topic: 'Tree',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/invert-binary-tree/'
  },
  {
    title: 'Number of Islands',
    topic: 'Graph',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/number-of-islands/'
  },
  {
    title: 'Longest Common Subsequence',
    topic: 'DP',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/longest-common-subsequence/'
  }
];

// @desc    Get all problems (seed if empty)
router.get('/', async (req, res) => {
  try {
    let problems = await Problem.find();

    if (problems.length === 0) {
      // Seed sample problems
      problems = await Problem.insertMany(sampleProblems);
    }

    res.json(problems);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get single problem
router.get('/:id', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    res.json(problem);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
