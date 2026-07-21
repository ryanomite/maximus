const express = require('express');
const router = express.Router();
const Workout = require('../models/Workout');
const ExerciseTemplate = require('../models/ExerciseTemplate');
const TrainingGoals = require('../models/TrainingGoals');
const { generateRoutine } = require('../services/gemini');
const hevy = require('../services/hevy');

router.post('/generate', async (req, res) => {
  try {
    // Get training goals
    const goals = await TrainingGoals.findOne();
    if (!goals || (!goals.goals && !goals.equipment)) {
      return res.status(400).json({ error: 'Please set your training goals first' });
    }

    // Get recent workouts (last 2)
    const recentWorkouts = await Workout.find()
      .sort({ startTime: -1 })
      .limit(2);

    // Get available exercises
    const exercises = await ExerciseTemplate.find();
    if (exercises.length === 0) {
      return res.status(400).json({ error: 'No exercises synced. Please sync exercises first.' });
    }

    // Generate routine with AI
    const routine = await generateRoutine(
      `${goals.goals}\n\nEquipment: ${goals.equipment}`,
      recentWorkouts,
      exercises
    );

    // Create routine in Hevy
    const hevyRoutine = await hevy.createRoutine({
      title: routine.title,
      exercises: routine.exercises.map(e => ({
        exerciseTemplateId: exercises.find(ex => ex.title === e.title)?.hevyId || exercises[0].hevyId,
        sets: e.sets
      }))
    });

    res.json({ routine, hevyRoutine });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
