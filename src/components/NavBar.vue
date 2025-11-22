<template>
  <nav class="navbar">
    <div class="logo">
      <h1>OdontoBem</h1>
    </div>
    <ul class="nav-links">
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/quem-somos">Quem Somos</router-link></li>
      <li><router-link to="/agendar">Agendar</router-link></li>
      <li><router-link to="/localizacao">Localização</router-link></li>
      <li><router-link to="/contato">Contato</router-link></li>
    </ul>
    <div class="burger" @click="toggleMenu">
      <div :class="{ 'line1': menuOpen }"></div>
      <div :class="{ 'line2': menuOpen }"></div>
      <div :class="{ 'line3': menuOpen }"></div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
  const navLinks = document.querySelector('.nav-links')
  if (menuOpen.value) {
    navLinks.classList.add('nav-active')
  } else {
    navLinks.classList.remove('nav-active')
  }
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
  background: #007bff;
  color: white;
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo h1 {
  margin: 0;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 25px;
}

.nav-links li a {
  color: white;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.nav-links li a:hover {
  color: #ffd700;
}

/* Burger menu para mobile */
.burger {
  display: none;
  flex-direction: column;
  cursor: pointer;
  gap: 5px;
}

.burger div {
  width: 25px;
  height: 3px;
  background: white;
  transition: all 0.3s ease;
}

/* Transformar burger em X */
.burger .line1 {
  transform: rotate(45deg) translate(5px, 5px);
}
.burger .line2 {
  opacity: 0;
}
.burger .line3 {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Mobile */
@media (max-width: 768px) {
  .nav-links {
    position: absolute;
    top: 70px;
    right: 0;
    background: #007bff;
    flex-direction: column;
    width: 100%;
    transform: translateX(100%);
    transition: transform 0.3s ease-in;
    padding: 20px 0;
    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  }

  .nav-links.nav-active {
    transform: translateX(0);
  }

  .nav-links li {
    margin: 15px 0;
    text-align: center;
  }

  .burger {
    display: flex;
  }
}
</style>
