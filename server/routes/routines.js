const express = require('express');
const router = express.Router();
const Routine = require('../models/Routine');
const hevy = require('../services/hevy');

router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    
    const routines = await Routine.find()
      .sort({ lastSyncedAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Routine.countDocuments();
    
    res.json({ routines, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/sync', async (req, res) => {
  try {
    const response = await hevy.fetchRoutines(1, 50);
    const routines = response.routines || [];
    
    let synced = 0;
    for (const routine of routines) {
      await Routine.findOneAndUpdate(
        { hevyId: routine.id },
        {
          hevyId: routine.id,
          title: routine.title,
          description: routine.description,
          folderId: routine.folderId,
          exercises: routine.exercises || [],
          lastSyncedAt: new Date()
        },
        { upsert: true }
      );
      synced++;
    }
    
    res.json({ message: `Synced ${synced} routines`, synced });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const routine = await Routine.findById(req.params.id);
    if (!routine) {
      return res.status(404).json({ error: 'Routine not found' });
    }
    res.json({ routine });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
