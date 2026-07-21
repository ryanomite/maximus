const mongoose = require('mongoose');

const ExerciseTemplateSchema = new mongoose.Schema({
  hevyId: { type: String, unique: true, index: true },
  title: String,
  type: String,
  muscleGroup: String,
  equipment: String,
  lastSyncedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ExerciseTemplate', ExerciseTemplateSchema);
