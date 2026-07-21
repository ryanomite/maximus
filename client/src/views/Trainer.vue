<template>
  <div class="trainer">
    <header>
      <h1>AI Trainer</h1>
      <router-link to="/">Back</router-link>
    </header>

    <section class="generate">
      <button @click="generate" :disabled="generating">
        {{ generating ? 'Generating...' : 'Generate Today\'s Workout' }}
      </button>
      <p v-if="error" class="error">{{ error }}</p>
    </section>

    <section v-if="routine" class="result">
      <h2>{{ routine.title }}</h2>
      <div class="exercises">
        <div v-for="(exercise, i) in routine.exercises" :key="i" class="exercise">
          <h3>{{ exercise.title }}</h3>
          <div class="sets">
            <div v-for="(set, j) in exercise.sets" :key="j" class="set">
              Set {{ j + 1 }}: {{ set.reps }} reps @ {{ set.weight }} lbs
            </div>
          </div>
        </div>
      </div>
      <p class="success">Routine created in Hevy!</p>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Trainer',
  data() {
    return {
      generating: false,
      routine: null,
      error: ''
    }
  },
  methods: {
    async generate() {
      this.generating = true
      this.error = ''
      this.routine = null
      
      try {
        const token = localStorage.getItem('auth_token')
        const res = await fetch('/api/trainer/generate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Auth-Token': token
          }
        })
        const data = await res.json()
        
        if (data.error) {
          this.error = data.error
        } else {
          this.routine = data.routine
        }
      } catch (err) {
        this.error = 'Failed to generate routine'
      }
      
      this.generating = false
    }
  }
}
</script>

<style scoped>
.trainer {
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

a {
  color: #4a9eff;
  text-decoration: none;
}

.generate {
  text-align: center;
  margin-bottom: 2rem;
}

button {
  padding: 1.5rem 3rem;
  border: none;
  border-radius: 8px;
  background: #4a9eff;
  color: #fff;
  font-size: 1.25rem;
  cursor: pointer;
}

button:disabled {
  background: #333;
  cursor: not-allowed;
}

.error {
  color: #ff4a4a;
  margin-top: 1rem;
}

.result {
  background: #222;
  padding: 1.5rem;
  border-radius: 8px;
}

.result h2 {
  margin-bottom: 1.5rem;
  color: #4a9eff;
}

.exercises {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.exercise {
  background: #333;
  padding: 1rem;
  border-radius: 8px;
}

.exercise h3 {
  margin-bottom: 0.5rem;
}

.sets {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.set {
  color: #ccc;
  font-size: 0.9rem;
}

.success {
  margin-top: 1rem;
  color: #4aff4a;
  text-align: center;
}
</style>
