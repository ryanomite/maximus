import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from './views/Dashboard.vue'
import Workouts from './views/Workouts.vue'
import Routines from './views/Routines.vue'
import Goals from './views/Goals.vue'
import Trainer from './views/Trainer.vue'
import Login from './views/Login.vue'

const routes = [
  { path: '/login', name: 'Login', component: Login },
  { path: '/', name: 'Dashboard', component: Dashboard },
  { path: '/workouts', name: 'Workouts', component: Workouts },
  { path: '/routines', name: 'Routines', component: Routines },
  { path: '/goals', name: 'Goals', component: Goals },
  { path: '/trainer', name: 'Trainer', component: Trainer }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('auth_token')
  if (to.name !== 'Login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
