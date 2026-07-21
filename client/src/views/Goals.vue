<template>
  <div class="goals">
    <header>
      <h1>Training Goals</h1>
      <router-link to="/">Back</router-link>
    </header>

    <form @submit.prevent="save">
      <div class="field">
        <label>Goals & Preferences</label>
        <textarea 
          v-model="goals" 
          placeholder="e.g., Build muscle, focus on compound lifts, 4 days per week..."
          rows="6"
        ></textarea>
      </div>

      <div class="field">
        <label>Available Equipment</label>
        <textarea 
          v-model="equipment" 
          placeholder="e.g., Barbell, dumbbells, bench, pull-up bar, cable machine..."
          rows="4"
        ></textarea>
      </div>

      <button type="submit" :disabled="saving">
        {{ saving ? 'Saving...' : 'Save Goals' }}
      </button>
      
      <p v-if="message" class="message">{{ message }}</p>
    </form>
  </div>
</template>

<script>
export default {
  name: 'Goals',
  data() {
    return {
      goals: '',
      equipment: '',
      saving: false,
      message: ''
    }
  },
  async mounted() {
    const token = localStorage.getItem('auth_token')
    const res = await fetch('/api/goals', {
      headers: { 'X-Auth-Token': token }
    })
    const data = await res.json()
    if (data.goals) {
      this.goals = data.goals.goals || ''
      this.equipment = data.goals.equipment || ''
    }
  },
  methods: {
    async save() {
      this.saving = true
      this.message = ''
      const token = localStorage.getItem('auth_token')
      await fetch('/api/goals', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Auth-Token': token
        },
        body: JSON.stringify({ goals: this.goals, equipment: this.equipment })
      })
      this.message = 'Goals saved!'
      this.saving = false
    }
  }
}
</script>

<style scoped>
.goals {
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

form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-weight: 600;
}

textarea {
  padding: 1rem;
  border: 1px solid #333;
  border-radius: 8px;
  background: #222;
  color: #fff;
  font-size: 1rem;
  resize: vertical;
  font-family: inherit;
}

button {
  padding: 1rem;
  border: none;
  border-radius: 8px;
  background: #4a9eff;
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
}

button:disabled {
  background: #333;
  cursor: not-allowed;
}

.message {
  color: #4aff4a;
  text-align: center;
}
</style>
