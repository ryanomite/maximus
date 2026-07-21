const express = require('express');
const router = express.Router();
const ExerciseTemplate = require('../models/ExerciseTemplate');
const hevy = require('../services/hevy');

router.get('/', async (req, res) => {
  try {
    const exercises = await ExerciseTemplate.find().sort({ title: 1 });
    res.json({ exercises });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/sync', async (req, res) => {
  try {
    const response = await hevy.fetchExerciseTemplates(1, 500);
    const exercises = response.exerciseTemplates || [];
    
    let synced = 0;
    for (const exercise of exercises) {
      await ExerciseTemplate.findOneAndUpdate(
        { hevyId: exercise.id },
        {
          hevyId: exercise.id,
          title: exercise.title,
          type: exercise.type,
          muscleGroup: exercise.muscleGroup,
          equipment: exercise.equipment,
          lastSyncedAt: new Date()
        },
        { upsert: true }
      );
      synced++;
    }
    
    res.json({ message: `Synced ${synced} exercises`, synced });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
