<template>
  <div class="app">
    <NavBar />
    <main class="contenu">
      <router-view />
    </main>
    <footer class="footer">
      <p>© 2026 QuincaBJ — Cotonou, Bénin</p>
    </footer>
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', Arial, sans-serif; background: #f7f7f5; color: #2c2c2a; }
.app { min-height: 100vh; display: flex; flex-direction: column; }
.contenu { flex: 1; max-width: 1200px; margin: 0 auto; width: 100%; padding: 20px; }
.footer { text-align: center; padding: 20px; color: #888780; font-size: 13px; }
</style>