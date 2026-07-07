<template>
  <header class="navbar">
    <div class="navbar-top">
      <router-link to="/" class="logo">
        <span class="logo-icon">🛠️</span> QuincaBJ
      </router-link>

      <div class="recherche">
        <input
          v-model="recherche"
          type="text"
          placeholder="Rechercher une perceuse, une vis, de la peinture..."
          @keyup.enter="lancerRecherche"
        />
      </div>

      <div class="icones">
        <router-link to="/" title="Accueil"><i class="icone">🏠</i></router-link>
        <router-link to="/panier" class="panier-lien" title="Panier">
          <i class="icone">🛒</i>
          <span v-if="totalPanier > 0" class="badge">{{ totalPanier }}</span>
        </router-link>
        <router-link v-if="!user" to="/connexion" class="link-auth">Connexion</router-link>
        <router-link v-if="user?.role === 'admin'" to="/admin" class="link-auth">Admin</router-link>
        <button v-if="user" type="button" class="btn-deco" @click="deconnexion">Déconnexion</button>
      </div>
    </div>

    <nav class="categories">
      <router-link to="/">Accueil</router-link>
      <router-link to="/panier">Panier</router-link>
      <router-link v-if="user?.role === 'admin'" to="/admin">Administration</router-link>
    </nav>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const recherche = ref('')
const user = ref(null)

function chargerUser() {
  user.value = JSON.parse(localStorage.getItem('user') || 'null')
}

function lancerRecherche() {
  if (recherche.value.trim()) {
    router.push({ path: '/', query: { q: recherche.value } })
  }
}

function deconnexion() {
  localStorage.removeItem('user')
  chargerUser()
  router.push('/connexion')
}

const totalPanier = computed(() => {
  const panier = JSON.parse(localStorage.getItem('panier') || '[]')
  return panier.reduce((total, item) => total + item.quantite, 0)
})

onMounted(() => {
  chargerUser()
  window.addEventListener('auth-changed', chargerUser)
})

onUnmounted(() => {
  window.removeEventListener('auth-changed', chargerUser)
})
</script>

<style scoped>
.navbar { background: #fff; border-bottom: 1px solid #e0e0dc; }
.navbar-top { display: flex; align-items: center; gap: 20px; max-width: 1200px; margin: 0 auto; padding: 14px 20px; }
.logo { font-weight: 600; font-size: 18px; color: #854F0B; text-decoration: none; display: flex; align-items: center; gap: 6px; white-space: nowrap; }
.recherche { flex: 1; }
.recherche input { width: 100%; height: 38px; border: 1px solid #d3d1c7; border-radius: 8px; padding: 0 14px; font-size: 14px; }
.recherche input:focus { outline: none; border-color: #185FA5; }
.icones { display: flex; align-items: center; gap: 16px; }
.icones a { text-decoration: none; color: #5f5e5a; font-size: 20px; position: relative; }
.panier-lien { position: relative; }
.badge { position: absolute; top: -6px; right: -10px; background: #185FA5; color: #fff; font-size: 11px; border-radius: 999px; padding: 1px 6px; }
.categories { display: flex; gap: 10px; flex-wrap: wrap; max-width: 1200px; margin: 0 auto; padding: 0 20px 12px; }
.categories a { text-decoration: none; color: #444441; font-size: 13px; background: #f1efe8; padding: 6px 12px; border-radius: 999px; }
.categories a:hover, .categories a.router-link-active { background: #FAEEDA; color: #854F0B; }
.link-auth, .btn-deco { text-decoration: none; color: #185FA5; background: none; border: none; font-weight: 700; cursor: pointer; font-size: 14px; }
.btn-deco { color: #8a1b1b; }
</style>