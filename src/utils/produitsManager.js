import { produits as produitsBase } from '../data/produits.js'

const LS_KEY = 'produits_admin'

function readAdmin() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]') } catch { return [] }
}

function writeAdmin(arr) {
  localStorage.setItem(LS_KEY, JSON.stringify(arr))
  window.dispatchEvent(new Event('produits-changed'))
}

// retourne la liste fusionnée: les produits admin remplacent ceux de base s'ils ont le même id
export function getAllProducts() {
  const admin = readAdmin()
  const mapAdmin = new Map(admin.map(p => [String(p.id), p]))
  const merged = produitsBase.map(p => mapAdmin.has(String(p.id)) ? mapAdmin.get(String(p.id)) : p)
  // ajouter produits admin qui n'existaient pas dans la base
  admin.forEach(p => {
    if (!produitsBase.find(b => String(b.id) === String(p.id))) merged.push(p)
  })
  return merged
}

export function addProduct(prod) {
  const admin = readAdmin()
  const all = getAllProducts()
  const maxId = all.reduce((m, p) => Math.max(m, Number(p.id || 0)), 0)
  const newProd = { ...prod, id: maxId + 1 }
  admin.push(newProd)
  writeAdmin(admin)
  return newProd
}

export function updateProduct(id, data) {
  const admin = readAdmin()
  const idx = admin.findIndex(p => String(p.id) === String(id))
  const updated = { ...data, id: Number(id) }
  if (idx >= 0) {
    admin[idx] = updated
  } else {
    // create override for base product
    admin.push(updated)
  }
  writeAdmin(admin)
  return updated
}

export function removeAdminProduct(id) {
  const admin = readAdmin()
  const filtered = admin.filter(p => Number(p.id) !== Number(id))
  writeAdmin(filtered)
}
