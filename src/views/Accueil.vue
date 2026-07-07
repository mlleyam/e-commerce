<template>
  <section class="accueil container">
    <header class="hero">
      <h1>QuincaBJ — Tout pour vos travaux</h1>
      <p>Outillage, visserie, peinture, sécurité et jardinage. Livraison rapide.</p>
    </header>

    <div class="actions">
      <input v-model="recherche" @keyup.enter="lancerRecherche" placeholder="Rechercher un produit..." />
      <select v-model="categorie" @change="changerCategorie">
        <option value="tous">Toutes catégories</option>
        <option value="outillage">Outillage</option>
        <option value="visserie">Visserie</option>
        <option value="peinture">Peinture</option>
        <option value="securite">Sécurité</option>
        <option value="jardinage">Jardinage</option>
      </select>
    </div>

    <section class="notification" v-if="message">
      {{ message }}
    </section>

    <section class="grid">
      <article v-for="p in produitsFiltres" :key="p.id" class="card">
        <img :src="getImageSrc(p.images?.[0])" :alt="p.nom" />
        <div class="carte-contenu">
          <h2>{{ p.nom }}</h2>
          <p class="categorie">{{ p.categorie }}</p>
          <p class="prix">{{ (p.prix / 100).toFixed(2) }} FCFA</p>
          <p class="description">{{ p.description }}</p>
          <button class="btn-ajouter" @click="ajouterAuPanier(p)">Ajouter au panier</button>
        </div>
      </article>
      <div v-if="produitsFiltres.length === 0" class="aucun-resultat">
        Aucun produit trouvé pour cette recherche.
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getAllProducts } from '../utils/produitsManager.js'

const route = useRoute()
const router = useRouter()
const recherche = ref(route.query.q?.toString() || '')
const categorie = ref(route.query.categorie?.toString() || 'tous')

watch(route, () => {
  recherche.value = route.query.q?.toString() || ''
  categorie.value = route.query.categorie?.toString() || 'tous'
})

const produitsBase = ref(getAllProducts())

watch(() => window.localStorage.getItem('produits_admin'), () => {
  produitsBase.value = getAllProducts()
})

const produitsFiltres = computed(() => {
  return produitsBase.value.filter(p => {
    const matchQ = recherche.value.trim() === '' || p.nom.toLowerCase().includes(recherche.value.toLowerCase()) || (p.description && p.description.toLowerCase().includes(recherche.value.toLowerCase()))
    const matchCat = categorie.value === 'tous' || p.categorie === categorie.value
    return matchQ && matchCat
  })
})

const message = ref('')
let messageTimer = null

function lancerRecherche() {
  router.push({ path: '/', query: { q: recherche.value.trim(), categorie: categorie.value !== 'tous' ? categorie.value : undefined } })
}

function changerCategorie() {
  router.push({ path: '/', query: { q: recherche.value.trim() || undefined, categorie: categorie.value !== 'tous' ? categorie.value : undefined } })
}

function getImageSrc(src) {
  if (!src) return placeholderSvg('Image+manquante')
  if (src.startsWith('data:') || src.startsWith('http') || src.startsWith('/')) return src
  return placeholderSvg(src)
}

function placeholderSvg(text) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="100%" height="100%" fill="#F1EFE8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#555">${text}</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

function ajouterAuPanier(produit) {
  const panier = JSON.parse(localStorage.getItem('panier') || '[]')
  const existant = panier.find(item => item.id === produit.id)
  if (existant) {
    existant.quantite += 1
  } else {
    panier.push({ id: produit.id, nom: produit.nom, prix: produit.prix, quantite: 1 })
  }
  localStorage.setItem('panier', JSON.stringify(panier))
  message.value = `✅ ${produit.nom} ajouté au panier !`
  if (messageTimer) {
    clearTimeout(messageTimer)
  }
  messageTimer = setTimeout(() => {
    message.value = ''
    messageTimer = null
  }, 15000)
}
</script>

<style scoped>
.container { padding: 16px; }
.hero { margin-bottom: 20px; }
.hero h1 { font-size: 32px; margin-bottom: 8px; }
.hero p { color: #5a564c; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
.actions input, .actions select { flex: 1; min-width: 220px; padding: 10px 12px; border: 1px solid #ccc; border-radius: 8px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 18px; }
.card { background: #fff; border: 1px solid #ece8df; border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; }
.card img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
.carte-contenu { padding: 16px; display: flex; flex-direction: column; gap: 10px; }
.categorie { text-transform: uppercase; font-size: 12px; color: #a17c45; }
.prix { font-weight: 700; color: #854F0B; }
.description { color: #555; font-size: 14px; line-height: 1.5; }
.btn-ajouter { margin-top: 12px; padding: 12px 14px; border: none; border-radius: 8px; background: #854F0B; color: #fff; cursor: pointer; font-weight: 600; }
.btn-ajouter:hover { background: #a06d45; }
.notification { margin-bottom: 18px; padding: 12px 16px; border-radius: 12px; background: #e8f7e7; color: #1f5d2f; border: 1px solid #b8e0be; font-weight: 600; }
.aucun-resultat { grid-column: 1 / -1; padding: 40px 20px; text-align: center; color: #666; background: #fff; border: 1px solid #ece8df; border-radius: 14px; }
</style>
