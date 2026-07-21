const mongoose = require('mongoose');

const SetSchema = new mongoose.Schema({
  type: { type: String, enum: ['normal', 'warmup', 'dropset', 'failure'] },
  weight: Number,
  reps: Number,
  rpe: Number
});

const ExerciseSchema = new mongoose.Schema({
  exerciseTemplateId: String,
  title: String,
  notes: String,
  sets: [SetSchema]
});

const RoutineSchema = new mongoose.Schema({
  hevyId: { type: String, unique: true, index: true },
  title: String,
  description: String,
  folderId: String,
  exercises: [ExerciseSchema],
  lastSyncedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Routine', RoutineSchema);
