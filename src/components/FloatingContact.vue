<template>
  <div class="floating-contact">
    <a href="https://wa.me/5511999999999" target="_blank" class="contact-btn whatsapp">
      <i class="fab fa-whatsapp"></i>
    </a>
    <a href="https://instagram.com/seuusuario" target="_blank" class="contact-btn instagram">
      <i class="fab fa-instagram"></i>
    </a>
    <a href="tel:+5511999999999" class="contact-btn phone">
      <i class="fas fa-phone-alt"></i>
    </a>
  </div>
</template>

<script setup>
// Não precisa de nada aqui por enquanto
</script>

<style scoped>
/* Container fixo no canto direito */
.floating-contact {
  position: fixed;
  right: 20px;
  bottom: 40px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  z-index: 1000;
}

/* Botões dos contatos */
.contact-btn {
  width: 50px;
  height: 50px;
  background-color: #007bff;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  font-size: 1.5rem;
  text-decoration: none;
  transition: transform 0.3s, background-color 0.3s;
}

.contact-btn:hover {
  transform: scale(1.2);
}

/* Cores específicas */
.contact-btn.whatsapp { background-color: #25d366; }
.contact-btn.instagram { background-color: #e1306c; }
.contact-btn.phone { background-color: #007bff; }

/* Responsividade para mobile */
@media (max-width: 768px) {
  .floating-contact {
    right: 15px;
    bottom: 30px;
    gap: 10px;
  }

  .contact-btn {
    width: 45px;
    height: 45px;
    font-size: 1.3rem;
  }
}
</style>
