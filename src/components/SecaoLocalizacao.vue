<template>
  <section id="localizacao" class="secao">
    <h2>Onde Ficamos</h2>
    <p>Rua Exemplo, 123 - Centro, Sua Cidade - SP</p>
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.123456!2d-46.123456!3d-23.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce!2sSeu+Endereco!5e0!3m2!1spt-BR!2sbr!4v1234567890"
      width="600"
      height="450"
      style="border:0;"
      allowfullscreen=""
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
    ></iframe>
  </section>
</template>

<script setup></script>

<style scoped>
.secao {
  padding: 60px 20px;
  background: #f8f9fb;
  border-radius: 12px;
  margin-bottom: 30px;
  text-align: center;
}

.secao h2 {
  color: #004999;
  margin-bottom: 20px;
  text-align: center;
}

.secao iframe {
  width: 100%;
  height: 400px;
  border-radius: 12px;
  margin-top: 20px;
}
</style>
