<template>
  <div class="dashboard">
    <header>
      <h1>Maximus</h1>
      <nav>
        <router-link to="/workouts">Workouts</router-link>
        <router-link to="/routines">Routines</router-link>
        <router-link to="/goals">Goals</router-link>
        <router-link to="/trainer">Trainer</router-link>
      </nav>
    </header>

    <section>
      <h2>Recent Workouts</h2>
      <div v-if="loading">Loading...</div>
      <div v-else-if="workouts.length === 0">No workouts synced yet</div>
      <div v-else class="list">
        <div v-for="workout in workouts" :key="workout._id" class="card">
          <h3>{{ workout.title }}</h3>
          <p>{{ formatDate(workout.startTime) }}</p>
          <p>{{ workout.exercises?.length || 0 }} exercises</p>
        </div>
      </div>
    </section>

    <section>
      <h2>Routines</h2>
      <div v-if="routines.length === 0">No routines synced yet</div>
      <div v-else class="list">
        <div v-for="routine in routines" :key="routine._id" class="card">
          <h3>{{ routine.title }}</h3>
          <p>{{ routine.exercises?.length || 0 }} exercises</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Dashboard',
  data() {
    return {
      workouts: [],
      routines: [],
      loading: true
    }
  },
  async mounted() {
    const token = localStorage.getItem('auth_token')
    const headers = { 'X-Auth-Token': token }
    
    const [workoutsRes, routinesRes] = await Promise.all([
      fetch('/api/workouts', { headers }),
      fetch('/api/routines', { headers })
    ])
    
    const workoutsData = await workoutsRes.json()
    const routinesData = await routinesRes.json()
    
    this.workouts = workoutsData.workouts || []
    this.routines = routinesData.routines || []
    this.loading = false
  },
  methods: {
    formatDate(date) {
      return new Date(date).toLocaleDateString()
    }
  }
}
</script>

<style scoped>
.dashboard {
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

h1 {
  font-size: 2rem;
}

nav {
  display: flex;
  gap: 1rem;
}

nav a {
  color: #4a9eff;
  text-decoration: none;
}

section {
  margin-bottom: 2rem;
}

h2 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #888;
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
  margin-bottom: 0.5rem;
}

.card p {
  color: #888;
  font-size: 0.9rem;
}
</style>
