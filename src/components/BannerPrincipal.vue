<template>
  <section class="banner-principal">
    <h1>Bem-vindo à OdontoBem!</h1>
    <p>Seu sorriso merece o melhor cuidado. Confira nossas notícias e agende sua consulta quando quiser!</p>

    <!-- Botão que leva para agendamento -->
    <button class="btn-agendar" @click="irParaAgendar">
      Agende sua consulta
    </button>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function irParaAgendar() {
  router.push('/agendar')
}
</script>

<style scoped>
.banner-principal {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 40px 20px;
  background: #007bff;
  color: white;
  border-radius: 12px;
  text-align: center;
}

/* Botão chamativo */
.btn-agendar {
  background-color: #ffd700;
  color: #007bff;
  font-weight: bold;
  padding: 12px 25px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
}

.btn-agendar:hover {
  background-color: #ffc700;
}
</style>
