<template>
  <nav class="menu">
    <button @click="scrollPara('quem-somos')">Quem Somos</button>
    <button @click="scrollPara('agendar')">Agendar Consulta</button>
    <button @click="scrollPara('localizacao')">Onde Ficamos</button>
    <button @click="scrollPara('video')">Vídeo</button>
  </nav>
</template>

<script setup>
function scrollPara(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.menu {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin: 30px 0;
}

.menu button {
  padding: 10px 20px;
  border: none;
  background: #007bff;
  color: white;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
}

.menu button:hover {
  background: #0056b3;
}
</style>
