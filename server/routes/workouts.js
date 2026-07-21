const express = require('express');
const router = express.Router();
const Workout = require('../models/Workout');
const hevy = require('../services/hevy');

router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    
    const workouts = await Workout.find()
      .sort({ startTime: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Workout.countDocuments();
    
    res.json({ workouts, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/sync', async (req, res) => {
  try {
    const response = await hevy.fetchWorkouts(1, 50);
    const workouts = response.workouts || [];
    
    let synced = 0;
    for (const workout of workouts) {
      await Workout.findOneAndUpdate(
        { hevyId: workout.id },
        {
          hevyId: workout.id,
          title: workout.title,
          description: workout.description,
          startTime: workout.startTime,
          endTime: workout.endTime,
          exercises: workout.exercises || [],
          completed: workout.completed,
          lastSyncedAt: new Date()
        },
        { upsert: true }
      );
      synced++;
    }
    
    res.json({ message: `Synced ${synced} workouts`, synced });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    if (!workout) {
      return res.status(404).json({ error: 'Workout not found' });
    }
    res.json({ workout });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
