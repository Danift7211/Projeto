<template>
  <section id="agendar" class="secao">
    <h2>Agende Sua Consulta</h2>
    <p>Entre em contato e marque sua consulta com nossos especialistas.</p>
    <button>Agendar Agora</button>
  </section>
</template>

<script setup></script>

<style scoped>
.secao {
  padding: 60px 20px;
  background: white;
  border-radius: 12px;
  margin-bottom: 30px;
  text-align: center;
}

.secao h2 {
  color: #004999;
  margin-bottom: 20px;
}

.secao button {
  background: #007bff;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
}

.secao button:hover {
  background: #0056b3;
}
</style>
