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

const WorkoutSchema = new mongoose.Schema({
  hevyId: { type: String, unique: true, index: true },
  title: String,
  description: String,
  startTime: Date,
  endTime: Date,
  exercises: [ExerciseSchema],
  completed: { type: Boolean, default: true },
  lastSyncedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Workout', WorkoutSchema);
