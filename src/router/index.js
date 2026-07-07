import { createRouter, createWebHistory } from 'vue-router'
import Accueil from '../views/Accueil.vue'
import Panier from '../views/Panier.vue'
import Connexion from '../views/Connexion.vue'
import Admin from '../views/Admin.vue'

const routes = [
  { path: '/', name: 'Accueil', component: Accueil },
  { path: '/panier', name: 'Panier', component: Panier },
  { path: '/connexion', name: 'Connexion', component: Connexion },
  { path: '/admin', name: 'Admin', component: Admin }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router