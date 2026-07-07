<template>
  <section class="admin-page">
    <div class="admin-header">
      <div>
        <h1>Administration des produits</h1>
        <p>Ajoutez, modifiez ou supprimez les articles affichés aux clients.</p>
      </div>
      <button class="btn-deco" type="button" @click="deconnexion">Se déconnecter</button>
    </div>

    <form class="admin-form" @submit.prevent="enregistrerProduit">
      <h2>{{ form.id ? 'Modifier le produit' : 'Ajouter un produit' }}</h2>

      <label>
        <span>Nom</span>
        <input v-model="form.nom" type="text" required />
      </label>

      <label>
        <span>Catégorie</span>
        <select v-model="form.categorie">
          <option value="outillage">Outillage</option>
          <option value="visserie">Visserie</option>
          <option value="peinture">Peinture</option>
          <option value="securite">Sécurité</option>
          <option value="jardinage">Jardinage</option>
        </select>
      </label>

      <label>
        <span>Prix (FCFA)</span>
        <input v-model.number="form.prix" type="number" min="0" step="100" required />
      </label>

      <label>
        <span>Description</span>
        <textarea v-model="form.description" rows="3" required></textarea>
      </label>

      <label>
        <span>Photo</span>
        <input type="file" accept="image/*" @change="choisirImage" />
        <input v-model="form.imageUrl" type="text" placeholder="Ou collez une URL d'image" />
      </label>

      <div v-if="form.imageUrl" class="preview">
        <img :src="form.imageUrl" alt="Aperçu du produit" />
      </div>

      <div class="form-actions">
        <button type="submit" class="btn-primary">{{ form.id ? 'Enregistrer les modifications' : 'Ajouter le produit' }}</button>
        <button v-if="form.id" type="button" class="btn-secondary" @click="resetForm">Annuler</button>
      </div>
    </form>

    <section v-if="isPrincipalAdmin" class="admin-panel">
      <h2>Demandes d’accès administrateur</h2>
      <p v-if="pendingAdmins.length === 0" class="empty-state">Aucune demande en attente pour le moment.</p>
      <ul v-else class="pending-list">
        <li v-for="pendingAdmin in pendingAdmins" :key="pendingAdmin.id">
          <div>
            <strong>{{ pendingAdmin.nom }}</strong>
            <p>{{ pendingAdmin.email }}</p>
          </div>
          <button type="button" class="btn-primary" @click="approuverAdmin(pendingAdmin.id)">Autoriser</button>
        </li>
      </ul>
    </section>

    <section class="produits-list">
      <h2>Produits existants</h2>
      <div class="grid">
        <article v-for="produit in produits" :key="produit.id" class="card">
          <img :src="getImageSrc(produit.images?.[0])" :alt="produit.nom" />
          <div class="card-content">
            <h3>{{ produit.nom }}</h3>
            <p class="categorie">{{ produit.categorie }}</p>
            <p class="prix">{{ formatPrice(produit.prix) }} FCFA</p>
            <p class="description">{{ produit.description }}</p>
            <div class="card-actions">
              <button type="button" class="btn-primary" @click="editerProduit(produit)">Modifier</button>
              <button type="button" class="btn-danger" @click="supprimerProduit(produit.id)">Supprimer</button>
            </div>
          </div>
        </article>
      </div>
    </section>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { addProduct, getAllProducts, removeAdminProduct, updateProduct } from '../utils/produitsManager.js'

const router = useRouter()
const produits = ref([])
const pendingAdmins = ref([])
const isPrincipalAdmin = ref(false)
const message = ref('')
const form = ref({
  id: null,
  nom: '',
  categorie: 'outillage',
  prix: 0,
  description: '',
  imageUrl: ''
})

function chargerProduits() {
  produits.value = getAllProducts()
}

function chargerDemandes() {
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  pendingAdmins.value = users.filter(user => user.role === 'admin' && !user.approved && !user.isPrincipal)
}

function resetForm() {
  form.value = {
    id: null,
    nom: '',
    categorie: 'outillage',
    prix: 0,
    description: '',
    imageUrl: ''
  }
}

function enregistrerProduit() {
  const payload = {
    nom: form.value.nom.trim(),
    categorie: form.value.categorie,
    prix: Number(form.value.prix),
    description: form.value.description.trim(),
    images: form.value.imageUrl ? [form.value.imageUrl] : []
  }

  if (!payload.nom || !payload.description) return

  if (form.value.id) {
    updateProduct(form.value.id, payload)
  } else {
    addProduct(payload)
  }

  chargerProduits()
  resetForm()
}

function editerProduit(produit) {
  form.value = {
    id: produit.id,
    nom: produit.nom,
    categorie: produit.categorie,
    prix: produit.prix,
    description: produit.description,
    imageUrl: produit.images?.[0] || ''
  }
}

function supprimerProduit(id) {
  removeAdminProduct(id)
  chargerProduits()
}

function choisirImage(event) {
  const file = event.target.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = () => {
    form.value.imageUrl = reader.result
  }
  reader.readAsDataURL(file)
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

function formatPrice(value) {
  return Number(value).toLocaleString('fr-FR')
}

function approuverAdmin(id) {
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const target = users.find(user => user.id === id)

  if (target) {
    target.approved = true
    localStorage.setItem('users', JSON.stringify(users))
    chargerDemandes()
    message.value = 'Le compte administrateur a été autorisé.'
  }
}

function deconnexion() {
  localStorage.removeItem('user')
  window.dispatchEvent(new Event('auth-changed'))
  router.push('/connexion')
}

onMounted(() => {
  const currentUser = JSON.parse(localStorage.getItem('user') || 'null')
  if (!currentUser || currentUser.role !== 'admin') {
    router.replace('/connexion')
    return
  }
  isPrincipalAdmin.value = Boolean(currentUser.isPrincipal)
  chargerProduits()
  chargerDemandes()
})
</script>

<style scoped>
.admin-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  background: white;
  border: 1px solid #ece8df;
  border-radius: 16px;
  padding: 20px;
}
.admin-header p {
  color: #6f6b62;
  margin-top: 6px;
}
.admin-form, .produits-list, .admin-panel {
  background: white;
  border: 1px solid #ece8df;
  border-radius: 16px;
  padding: 20px;
}
.admin-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.admin-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-weight: 600;
  color: #3f3d37;
}
input, select, textarea {
  padding: 10px 12px;
  border: 1px solid #d3d1c7;
  border-radius: 10px;
  font: inherit;
}
.preview img {
  width: 140px;
  height: 100px;
  object-fit: cover;
  border-radius: 12px;
  border: 1px solid #e4dfd5;
}
.form-actions, .card-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.btn-primary, .btn-secondary, .btn-danger, .btn-deco {
  border: none;
  border-radius: 10px;
  padding: 10px 14px;
  cursor: pointer;
  font-weight: 700;
}
.btn-primary, .btn-deco {
  background: #854F0B;
  color: white;
}
.btn-secondary {
  background: #ece8df;
  color: #5a564c;
}
.btn-danger {
  background: #f2d1d1;
  color: #8a1b1b;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
  margin-top: 14px;
}
.card {
  border: 1px solid #ece8df;
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
}
.card img {
  width: 100%;
  height: 140px;
  object-fit: cover;
  background: #f1efe8;
}
.card-content {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.categorie {
  text-transform: uppercase;
  font-size: 12px;
  color: #a17c45;
}
.prix {
  font-weight: 700;
  color: #854F0B;
}
.description {
  color: #615f59;
  font-size: 14px;
  line-height: 1.45;
}
.pending-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
}
.pending-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  border: 1px solid #ece8df;
  border-radius: 12px;
  padding: 12px 14px;
}
.pending-list p {
  color: #6f6b62;
  margin-top: 4px;
}
.empty-state {
  color: #6f6b62;
  margin-top: 10px;
}
</style>
