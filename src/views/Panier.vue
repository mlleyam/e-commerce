<template>
  <section class="panier container">
    <h1>Votre panier</h1>

    <div v-if="items.length === 0" class="vide">
      <p>Votre panier est vide.</p>
      <p>Ajoutez des produits depuis la page d'accueil.</p>
    </div>

    <div v-else>
      <table class="table-panier">
        <thead>
          <tr>
            <th>Produit</th>
            <th>Quantité</th>
            <th>Prix</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td>
              <div class="produit-info">
                <img :src="getImageSrc(item.image)" alt="item.nom" />
                <div>
                  <strong>{{ item.nom }}</strong>
                  <p>{{ item.categorie }}</p>
                </div>
              </div>
            </td>
            <td>
              <div class="quantite-actions">
                <button @click="decrement(item)">−</button>
                <span>{{ item.quantite }}</span>
                <button @click="increment(item)">+</button>
              </div>
            </td>
            <td>{{ formatPrice(item.prix) }} FCFA</td>
            <td>{{ formatPrice(item.prix * item.quantite) }} FCFA</td>
            <td><button class="btn-supprimer" @click="supprimer(item.id)">Supprimer</button></td>
          </tr>
        </tbody>
      </table>

      <div class="resume">
        <p>Total du panier :</p>
        <strong>{{ formatPrice(total) }} FCFA</strong>
      </div>

      <div class="actions">
        <button class="btn-vider" @click="viderPanier">Vider le panier</button>
        <button class="btn-commander" @click="commander">Passer la commande</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { getAllProducts } from '../utils/produitsManager.js'

const router = useRouter()
const panier = ref([])
const produitsBase = ref(getAllProducts())

function chargerPanier() {
  panier.value = JSON.parse(localStorage.getItem('panier') || '[]')
}

function enregistrerPanier(collection) {
  localStorage.setItem('panier', JSON.stringify(collection))
  panier.value = collection
  window.dispatchEvent(new Event('panier-changed'))
}

const items = computed(() => {
  return panier.value.map(item => {
    const produit = produitsBase.value.find(p => p.id === item.id) || {}
    return {
      id: item.id,
      nom: item.nom || produit.nom || 'Produit inconnu',
      categorie: produit.categorie || '—',
      prix: item.prix || produit.prix || 0,
      quantite: item.quantite,
      image: produit.images?.[0] || item.image || ''
    }
  })
})

const total = computed(() => items.value.reduce((acc, item) => acc + item.prix * item.quantite, 0))

function increment(item) {
  const copie = panier.value.map(i => i.id === item.id ? { ...i, quantite: i.quantite + 1 } : i)
  enregistrerPanier(copie)
}

function decrement(item) {
  const copie = panier.value
    .map(i => i.id === item.id ? { ...i, quantite: Math.max(1, i.quantite - 1) } : i)
  enregistrerPanier(copie)
}

function supprimer(id) {
  enregistrerPanier(panier.value.filter(item => item.id !== id))
}

function viderPanier() {
  enregistrerPanier([])
}

function commander() {
  if (items.value.length === 0) return
  router.push('/')
  alert('Commande envoyée — merci !')
}

function formatPrice(value) {
  return Number(value).toLocaleString('fr-FR')
}

function getImageSrc(src) {
  if (!src) return placeholderSvg('Image manquante')
  if (src.startsWith('data:') || src.startsWith('http') || src.startsWith('/')) return src
  return placeholderSvg(src)
}

function placeholderSvg(text) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="100%" height="100%" fill="#F1EFE8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#555">${text}</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

onMounted(() => {
  chargerPanier()
  produitsBase.value = getAllProducts()
  window.addEventListener('panier-changed', chargerPanier)
  window.addEventListener('produits-changed', () => {
    produitsBase.value = getAllProducts()
  })
})

onUnmounted(() => {
  window.removeEventListener('panier-changed', chargerPanier)
})
</script>

<style scoped>
.container { padding: 16px; }
.panier h1 { margin-bottom: 18px; }
.vide { background: #fff; padding: 24px; border-radius: 14px; border: 1px solid #ece8df; }
.table-panier { width: 100%; border-collapse: collapse; background: #fff; }
.table-panier th, .table-panier td { padding: 14px 12px; border-bottom: 1px solid #ece8df; text-align: left; }
.table-panier th { background: #f7f3ed; color: #5a564c; font-weight: 600; }
.produit-info { display: flex; align-items: center; gap: 12px; }
.produit-info img { width: 72px; height: 72px; object-fit: cover; border-radius: 12px; background: #f1efe8; }
.quantite-actions { display: inline-flex; align-items: center; gap: 8px; }
.quantite-actions button { width: 32px; height: 32px; border: 1px solid #ccc; background: #fff; border-radius: 8px; cursor: pointer; }
.btn-supprimer { padding: 10px 14px; border: none; background: #f2d1d1; color: #8a1b1b; border-radius: 8px; cursor: pointer; }
.resume { display: flex; justify-content: flex-end; align-items: center; gap: 16px; margin-top: 20px; font-size: 18px; }
.actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 18px; }
.btn-vider, .btn-commander { padding: 12px 18px; border: none; border-radius: 10px; cursor: pointer; }
.btn-vider { background: #ece8df; color: #5a564c; }
.btn-commander { background: #854F0B; color: #fff; }
</style>
