const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  topic: {
    type: String,
    required: true,
    enum: ['Array', 'String', 'Linked List', 'Stack', 'Queue', 'Tree', 'Graph', 'DP', 'Greedy', 'Backtracking']
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Easy', 'Medium', 'Hard']
  },
  link: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Problem', problemSchema);
