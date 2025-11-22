<template>
  <section class="quem-somos">
    <div class="conteudo">
      <h2>Quem Somos</h2>
      <p>
        Desde 1999, a <strong>Clínica OdontoBem</strong> tem uma missão simples, mas profunda: construir sorrisos que transformam vidas. 
        Aqui, cada atendimento é feito com atenção, carinho e respeito, porque acreditamos que um sorriso vai além da estética — ele é expressão de confiança, alegria e bem-estar.
      </p>
      <p>
        Nossa equipe une experiência, tecnologia e cuidado humano para que cada paciente se sinta acolhido. 
        Mais do que tratar dentes, queremos criar histórias de confiança e felicidade, um sorriso de cada vez.
      </p>
      <div class="missao">
        <h3>Nossa Missão</h3>
        <p>Seu sorriso, nosso sorriso.</p>
      </div>
    </div>
  </section>
</template>

<script setup></script>

<style scoped>
.quem-somos {
  background: linear-gradient(135deg, #eaf6ff 0%, #ffffff 100%);
  padding: 60px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.conteudo {
  max-width: 900px;
  background: #fff;
  padding: 40px 50px;
  border-left: 6px solid #007bff;
  border-radius: 12px;
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.quem-somos h2 {
  font-size: 2rem;
  color: #007bff;
  margin-bottom: 20px;
}

.quem-somos p {
  color: #444;
  font-size: 1.05rem;
  line-height: 1.8;
  margin-bottom: 20px;
}

.missao {
  background: #f8faff;
  border-radius: 10px;
  padding: 20px;
  margin-top: 30px;
  border: 1px solid #dceeff;
}

.missao h3 {
  color: #007bff;
  margin-bottom: 10px;
}

@media (max-width: 768px) {
  .conteudo {
    padding: 30px 20px;
  }

  .quem-somos h2 {
    font-size: 1.7rem;
  }

  .quem-somos p {
    font-size: 1rem;
  }
}
</style>
