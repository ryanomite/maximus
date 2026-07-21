const express = require('express');
const router = express.Router();
const TrainingGoals = require('../models/TrainingGoals');

router.get('/', async (req, res) => {
  try {
    let goals = await TrainingGoals.findOne();
    if (!goals) {
      goals = await TrainingGoals.create({ goals: '', equipment: '' });
    }
    res.json({ goals });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/', async (req, res) => {
  try {
    const { goals, equipment } = req.body;
    let doc = await TrainingGoals.findOne();
    if (!doc) {
      doc = await TrainingGoals.create({ goals, equipment });
    } else {
      doc.goals = goals;
      doc.equipment = equipment;
      doc.updatedAt = new Date();
      await doc.save();
    }
    res.json({ goals: doc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
