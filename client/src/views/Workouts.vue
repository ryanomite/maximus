<template>
  <div class="workouts">
    <header>
      <h1>Workouts</h1>
      <div class="actions">
        <button @click="syncWorkouts" :disabled="syncing">
          {{ syncing ? 'Syncing...' : 'Sync from Hevy' }}
        </button>
        <router-link to="/">Back</router-link>
      </div>
    </header>

    <div v-if="loading">Loading...</div>
    <div v-else-if="workouts.length === 0">No workouts found</div>
    <div v-else class="list">
      <div v-for="workout in workouts" :key="workout._id" class="card">
        <h3>{{ workout.title }}</h3>
        <p class="date">{{ formatDate(workout.startTime) }}</p>
        <div v-if="workout.exercises?.length" class="exercises">
          <div v-for="exercise in workout.exercises" :key="exercise._id" class="exercise">
            <span class="name">{{ exercise.title }}</span>
            <span class="sets">{{ exercise.sets?.length || 0 }} sets</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Workouts',
  data() {
    return {
      workouts: [],
      loading: true,
      syncing: false
    }
  },
  async mounted() {
    await this.loadWorkouts()
  },
  methods: {
    async loadWorkouts() {
      const token = localStorage.getItem('auth_token')
      const res = await fetch('/api/workouts', {
        headers: { 'X-Auth-Token': token }
      })
      const data = await res.json()
      this.workouts = data.workouts || []
      this.loading = false
    },
    async syncWorkouts() {
      this.syncing = true
      const token = localStorage.getItem('auth_token')
      await fetch('/api/workouts/sync', {
        headers: { 'X-Auth-Token': token }
      })
      await this.loadWorkouts()
      this.syncing = false
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString()
    }
  }
}
</script>

<style scoped>
.workouts {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}

button {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  background: #4a9eff;
  color: #fff;
  cursor: pointer;
}

button:disabled {
  background: #333;
  cursor: not-allowed;
}

a {
  color: #4a9eff;
  text-decoration: none;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.card {
  background: #222;
  padding: 1rem;
  border-radius: 8px;
}

.card h3 {
  margin-bottom: 0.25rem;
}

.date {
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.exercises {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.exercise {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem;
  background: #333;
  border-radius: 4px;
}

.sets {
  color: #888;
}
</style>
