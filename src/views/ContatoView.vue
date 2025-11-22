<template>
  <div class="contato">
    <h2>Entre em Contato</h2>
    <p>Fale conosco pelos nossos canais:</p>

    <ul class="contatos-lista">
      <li>
        <i class="fa-brands fa-whatsapp"></i>
        <a href="https://wa.me/5511999999999" target="_blank">+55 11 99999-9999</a>
      </li>
      <li>
        <i class="fa-brands fa-instagram"></i>
        <a href="https://www.instagram.com/odontobem" target="_blank">@odontobem</a>
      </li>
      <li>
        <i class="fa-solid fa-phone"></i>
        <a href="tel:+5511999999999">+55 11 99999-9999</a>
      </li>
    </ul>
  </div>
</template>

<script setup></script>

<style scoped>
.contato {
  max-width: 900px;
  margin: 50px auto;
  padding: 30px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  text-align: center;
}

.contato h2 {
  color: #007bff;
  margin-bottom: 20px;
}

.contatos-lista {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
}

.contatos-lista li {
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.contatos-lista li i {
  color: #007bff;
  font-size: 1.5rem;
}

.contatos-lista li a {
  text-decoration: none;
  color: #333;
  font-weight: 600;
  transition: color 0.3s;
}

.contatos-lista li a:hover {
  color: #007bff;
}

/* Responsivo */
@media (max-width: 600px) {
  .contatos-lista {
    gap: 15px;
  }

  .contatos-lista li {
    font-size: 1rem;
  }

  .contatos-lista li i {
    font-size: 1.3rem;
  }
}
</style>
