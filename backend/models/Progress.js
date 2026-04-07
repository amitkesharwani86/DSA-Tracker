const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Problem',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'revision'],
    default: 'pending'
  },
  notes: {
    type: String,
    default: ''
  },
  completedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for unique user-problem
progressSchema.index({ user: 1, problem: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
