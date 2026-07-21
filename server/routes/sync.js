const Workout = require('../models/Workout');
const Routine = require('../models/Routine');
const ExerciseTemplate = require('../models/ExerciseTemplate');
const hevy = require('../services/hevy');

module.exports = async (req, res) => {
  try {
    const results = { workouts: 0, routines: 0, exercises: 0 };
    
    // Sync workouts
    const workoutRes = await hevy.fetchWorkouts(1, 50);
    for (const workout of workoutRes.workouts || []) {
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
      results.workouts++;
    }
    
    // Sync routines
    const routineRes = await hevy.fetchRoutines(1, 50);
    for (const routine of routineRes.routines || []) {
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
      results.routines++;
    }
    
    // Sync exercise templates
    const exerciseRes = await hevy.fetchExerciseTemplates(1, 500);
    for (const exercise of exerciseRes.exerciseTemplates || []) {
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
      results.exercises++;
    }
    
    res.json({ message: 'Sync completed', results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
