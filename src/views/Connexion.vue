<template>
  <section class="auth-page">
    <div class="auth-card">
      <div class="tabs">
        <button :class="{ active: mode === 'login' }" type="button" @click="mode = 'login'">Connexion</button>
        <button :class="{ active: mode === 'register' }" type="button" @click="mode = 'register'">Inscription</button>
      </div>

      <h1>{{ mode === 'login' ? 'Connexion' : 'Créer un compte' }}</h1>
      <p class="subtitle">Choisissez un compte client ou administrateur pour accéder à la boutique.</p>

      <form @submit.prevent="soumettre">
        <label>
          <span>Email</span>
          <input v-model="form.email" type="email" placeholder="ex: jean@quincabj.com" required />
        </label>

        <label>
          <span>Mot de passe</span>
          <input v-model="form.password" type="password" placeholder="••••••••" required />
        </label>

        <label>
          <span>Rôle</span>
          <select v-model="form.role">
            <option value="client">Client</option>
            <option value="admin">Administrateur</option>
          </select>
        </label>

        <label v-if="mode === 'register'">
          <span>Nom</span>
          <input v-model="form.nom" type="text" placeholder="Votre nom" required />
        </label>

        <button type="submit" class="btn-submit">
          {{ mode === 'login' ? 'Se connecter' : "S'inscrire" }}
        </button>
      </form>

      <p v-if="message" class="message">{{ message }}</p>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const mode = ref('login')
const message = ref('')
const form = ref({
  email: '',
  password: '',
  role: 'client',
  nom: ''
})

function chargerUsers() {
  const users = JSON.parse(localStorage.getItem('users') || '[]')

  if (!Array.isArray(users) || users.length === 0) {
    return []
  }

  const normalizedUsers = users.map(user => ({
    ...user,
    approved: user.role === 'admin' ? (user.approved ?? user.isPrincipal ?? false) : true,
    isPrincipal: Boolean(user.isPrincipal)
  }))

  localStorage.setItem('users', JSON.stringify(normalizedUsers))
  return normalizedUsers
}

function enregistrerUser(user) {
  localStorage.setItem('user', JSON.stringify(user))
  window.dispatchEvent(new Event('auth-changed'))
}

function soumettre() {
  const users = chargerUsers()

  if (mode.value === 'register') {
    const exists = users.some(item => item.email.toLowerCase() === form.value.email.toLowerCase())
    if (exists) {
      message.value = 'Cet email est déjà utilisé.'
      return
    }

    const isFirstUser = users.length === 0
    const newUser = {
      id: Date.now(),
      nom: form.value.nom.trim(),
      email: form.value.email.trim(),
      password: form.value.password,
      role: form.value.role,
      approved: true,
      isPrincipal: form.value.role === 'admin' ? isFirstUser : false
    }

    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    enregistrerUser(newUser)
    message.value = 'Compte créé avec succès.'
    router.push(newUser.role === 'admin' ? '/admin' : '/')
    return
  }

  const user = users.find(item => item.email.toLowerCase() === form.value.email.toLowerCase() && item.password === form.value.password)
  if (!user) {
    message.value = 'Email ou mot de passe incorrect.'
    return
  }

  enregistrerUser(user)
  router.push(user.role === 'admin' ? '/admin' : '/')
}

onMounted(() => {
  chargerUsers()
  const currentUser = JSON.parse(localStorage.getItem('user') || 'null')
  if (currentUser) {
    router.replace(currentUser.role === 'admin' ? '/admin' : '/')
  }
})
</script>

<style scoped>
.auth-page {
  min-height: 70vh;
  display: grid;
  place-items: center;
  padding: 20px 0;
}
.auth-card {
  width: min(100%, 500px);
  background: #fff;
  border: 1px solid #ece8df;
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 10px 28px rgba(17, 24, 39, 0.06);
}
.tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}
.tabs button {
  flex: 1;
  border: 1px solid #ddd7c9;
  background: #f7f3ed;
  border-radius: 999px;
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 600;
  color: #524f46;
}
.tabs button.active {
  background: #854F0B;
  color: white;
  border-color: #854F0B;
}
.subtitle {
  color: #6f6b62;
  margin-bottom: 16px;
}
form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-weight: 600;
  color: #3f3d37;
}
input, select {
  padding: 11px 12px;
  border: 1px solid #d3d1c7;
  border-radius: 10px;
  font-size: 15px;
}
.btn-submit {
  margin-top: 6px;
  background: #185FA5;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 12px 14px;
  cursor: pointer;
  font-weight: 700;
}
.message {
  margin-top: 12px;
  padding: 10px 12px;
  background: #f5ede0;
  border-radius: 10px;
  color: #7a4d12;
}
</style>
