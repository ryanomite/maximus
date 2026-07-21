<template>
  <div class="login">
    <h1>Maximus</h1>
    <form @submit.prevent="login">
      <input 
        v-model="secret" 
        type="password" 
        placeholder="Enter access code"
        required
      >
      <button type="submit">Enter</button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      secret: '',
      error: ''
    }
  },
  methods: {
    async login() {
      try {
        const res = await fetch('/api/auth/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ secret: this.secret })
        })
        const data = await res.json()
        if (data.authenticated) {
          localStorage.setItem('auth_token', this.secret)
          document.cookie = `auth_token=${this.secret};path=/;max-age=31536000`
          this.$router.push('/')
        } else {
          this.error = 'Invalid code'
        }
      } catch (err) {
        this.error = 'Connection error'
      }
    }
  }
}
</script>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 2rem;
}

h1 {
  font-size: 3rem;
  margin-bottom: 2rem;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 300px;
}

input {
  padding: 1rem;
  border: 1px solid #333;
  border-radius: 8px;
  background: #222;
  color: #fff;
  font-size: 1rem;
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

button:hover {
  background: #3a8eef;
}

.error {
  color: #ff4a4a;
  text-align: center;
}
</style>
