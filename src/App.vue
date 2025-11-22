<template>
  <Navbar />

  <main class="conteudo">
    <router-view />
  </main>

  <FloatingContact />

  <footer class="rodape">
    <p>© 2025 Clínica OdontoBem — Todos os direitos reservados.</p>
  </footer>
</template>

<script setup>
import Navbar from './components/NavBar.vue'
import FloatingContact from './components/FloatingContact.vue'
// Seus imports de componentes estão corretos
</script>

<style scoped>
/* Rodapé */
.rodape {
  background-color: #007bff;
  color: white;
  text-align: center;
  padding: 15px 0;
  font-size: 0.95rem;
  box-shadow: 0 -2px 6px rgba(0, 0, 0, 0.1);
  /* Garantindo que o rodapé não seja afetado pelo padding-bottom do .conteudo */
  width: 100%; 
  z-index: 10; /* Garante que fique acima de outros elementos se houver */
}
</style>