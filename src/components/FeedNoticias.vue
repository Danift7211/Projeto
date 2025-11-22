<template>
  <section class="noticias">
    <h3>Notícias e Dicas</h3>
    <div class="cards">
      <article v-for="(noticia, index) in noticias" :key="index" class="card">
        <h4>{{ noticia.titulo }}</h4>
        <p>{{ noticia.descricao }}</p>
      </article>
    </div>
  </section>
</template>

<script setup>
const noticias = [
  { titulo: "Clareamento a laser", descricao: "Conheça nosso novo método de clareamento rápido e seguro." },
  { titulo: "Prevenção é essencial", descricao: "Dicas para manter sua saúde bucal sempre em dia." },
  { titulo: "Odontopediatria", descricao: "Atendimento especializado para o sorriso das crianças." }
]
</script>

<style scoped>
.noticias {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.noticias h3 {
  color: #004999;
  text-align: center;
  margin-bottom: 25px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.card {
  background: #f8f9fb;
  padding: 20px;
  border-radius: 10px;
  transition: transform 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.card h4 {
  color: #007bff;
  margin-bottom: 10px;
}
</style>
