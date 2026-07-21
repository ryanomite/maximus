const BASE_URL = 'https://api.hevyapp.com';

const headers = {
  'api-key': process.env.HEVY_API_KEY,
  'Content-Type': 'application/json'
};

const fetchWorkouts = async (page = 1, pageSize = 20) => {
  const res = await fetch(`${BASE_URL}/v1/workouts?page=${page}&pageSize=${pageSize}`, { headers });
  return res.json();
};

const fetchWorkout = async (workoutId) => {
  const res = await fetch(`${BASE_URL}/v1/workouts/${workoutId}`, { headers });
  return res.json();
};

const fetchRoutines = async (page = 1, pageSize = 20) => {
  const res = await fetch(`${BASE_URL}/v1/routines?page=${page}&pageSize=${pageSize}`, { headers });
  return res.json();
};

const fetchRoutine = async (routineId) => {
  const res = await fetch(`${BASE_URL}/v1/routines/${routineId}`, { headers });
  return res.json();
};

const fetchExerciseTemplates = async (page = 1, pageSize = 100) => {
  const res = await fetch(`${BASE_URL}/v1/exercise_templates?page=${page}&pageSize=${pageSize}`, { headers });
  return res.json();
};

const createRoutine = async (routine) => {
  const res = await fetch(`${BASE_URL}/v1/routines`, {
    method: 'POST',
    headers,
    body: JSON.stringify(routine)
  });
  return res.json();
};

module.exports = {
  fetchWorkouts,
  fetchWorkout,
  fetchRoutines,
  fetchRoutine,
  fetchExerciseTemplates,
  createRoutine
};
