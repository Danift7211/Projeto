<template>
  <section class="localizacao">
    <div class="conteudo">
      <h2>Onde Estamos</h2>
      <p>Venha nos visitar e descubra por que a <strong>OdontoBem</strong> é referência em cuidado e confiança.</p>

      <div class="endereco">
        <i class="fa-solid fa-location-dot"></i>
        <span>Rua Sorriso Alegre, 123 – Centro, SuaCidade</span>
      </div>

      <div class="mapa">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.123456!2d-46.633308!3d-23.55052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5ab23456789%3A0xabcdef1234567890!2sCl%C3%ADnica%20OdontoBem!5e0!3m2!1spt-BR!2sbr!4v1697216789012!5m2!1spt-BR!2sbr"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </div>

      <!-- Botão de rota -->
      <a
        href="https://www.google.com/maps/dir/?api=1&destination=Rua+Sorriso+Alegre,+123+-+Centro,+SuaCidade"
        target="_blank"
        class="botao-rota"
      >
        <i class="fa-solid fa-route"></i>
        Traçar rota até a clínica
      </a>
    </div>
  </section>
</template>

<script setup></script>

<style scoped>
.localizacao {
  padding: 60px 20px;
  background: linear-gradient(180deg, #f7faff 0%, #ffffff 100%);
  text-align: center;
}

.conteudo {
  max-width: 900px;
  margin: 0 auto;
  background: #fff;
  border-radius: 16px;
  padding: 40px 25px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  transition: 0.3s;
}

h2 {
  color: #007bff;
  font-size: 2rem;
  margin-bottom: 15px;
}

p {
  color: #555;
  font-size: 1.1rem;
  margin-bottom: 20px;
  line-height: 1.6;
}

.endereco {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 30px;
}

.endereco i {
  color: #007bff;
  font-size: 1.3rem;
}

/* Estilo do mapa */
.mapa iframe {
  width: 100%;
  height: 400px;
  border: none;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Botão “Traçar rota” */
.botao-rota {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 25px;
  padding: 12px 24px;
  background-color: #007bff;
  color: white;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  border-radius: 8px;
  transition: 0.3s;
  box-shadow: 0 4px 10px rgba(0, 123, 255, 0.3);
}

.botao-rota:hover {
  background-color: #0056b3;
  transform: translateY(-2px);
}

.botao-rota i {
  font-size: 1.1rem;
}

/* Responsividade */
@media (max-width: 600px) {
  h2 {
    font-size: 1.6rem;
  }

  .conteudo {
    padding: 25px 15px;
  }

  .endereco {
    flex-direction: column;
    font-size: 1rem;
  }

  .mapa iframe {
    height: 300px;
  }

  .botao-rota {
    width: 100%;
    justify-content: center;
  }
}
</style>
