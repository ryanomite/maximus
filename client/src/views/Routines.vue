<template>
  <div class="routines">
    <header>
      <h1>Routines</h1>
      <div class="actions">
        <button @click="syncRoutines" :disabled="syncing">
          {{ syncing ? 'Syncing...' : 'Sync from Hevy' }}
        </button>
        <router-link to="/">Back</router-link>
      </div>
    </header>

    <div v-if="loading">Loading...</div>
    <div v-else-if="routines.length === 0">No routines found</div>
    <div v-else class="list">
      <div v-for="routine in routines" :key="routine._id" class="card">
        <h3>{{ routine.title }}</h3>
        <p class="desc">{{ routine.description || 'No description' }}</p>
        <div v-if="routine.exercises?.length" class="exercises">
          <div v-for="exercise in routine.exercises" :key="exercise._id" class="exercise">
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
  name: 'Routines',
  data() {
    return {
      routines: [],
      loading: true,
      syncing: false
    }
  },
  async mounted() {
    await this.loadRoutines()
  },
  methods: {
    async loadRoutines() {
      const token = localStorage.getItem('auth_token')
      const res = await fetch('/api/routines', {
        headers: { 'X-Auth-Token': token }
      })
      const data = await res.json()
      this.routines = data.routines || []
      this.loading = false
    },
    async syncRoutines() {
      this.syncing = true
      const token = localStorage.getItem('auth_token')
      await fetch('/api/routines/sync', {
        headers: { 'X-Auth-Token': token }
      })
      await this.loadRoutines()
      this.syncing = false
    }
  }
}
</script>

<style scoped>
.routines {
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

.desc {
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
