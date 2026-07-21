const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const buildPrompt = (goals, recentWorkouts, exercises) => {
  const workoutSummary = recentWorkouts.map(w => {
    const exercisesList = w.exercises.map(e => 
      `  - ${e.title}: ${e.sets.map(s => `${s.reps}x${s.weight}lbs`).join(', ')}`
    ).join('\n');
    return `${w.title} (${new Date(w.startTime).toLocaleDateString()}):\n${exercisesList}`;
  }).join('\n\n');

  const exerciseList = exercises.map(e => `${e.title} (${e.muscleGroup}, ${e.equipment})`).join('\n');

  return `You are an expert personal trainer. Create a workout routine for today based on:

TRAINING GOALS:
${goals}

RECENT WORKOUTS:
${workoutSummary}

AVAILABLE EXERCISES:
${exerciseList}

Create a routine with:
- 4-6 exercises
- 3-4 sets each
- Appropriate reps (8-12 for hypertrophy, 3-6 for strength)
- Progressive overload suggestions based on recent performance

Return ONLY valid JSON in this format:
{
  "title": "Routine Name",
  "exercises": [
    {
      "title": "Exercise Name",
      "sets": [
        { "type": "normal", "weight": 0, "reps": 0 }
      ]
    }
  ]
}`;
};

const generateRoutine = async (goals, recentWorkouts, exercises) => {
  const prompt = buildPrompt(goals, recentWorkouts, exercises);
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: prompt
  });
  
  const text = response.text;
  
  // Extract JSON from response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Invalid response from AI');
  }
  
  return JSON.parse(jsonMatch[0]);
};

module.exports = { generateRoutine };
