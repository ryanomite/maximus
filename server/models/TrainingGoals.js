const mongoose = require('mongoose');

const TrainingGoalsSchema = new mongoose.Schema({
  goals: { type: String, default: '' },
  equipment: { type: String, default: '' },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TrainingGoals', TrainingGoalsSchema);
