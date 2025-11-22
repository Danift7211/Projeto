<template>
  <div class="home">
    <BannerPrincipal />
    <FeedNoticias />

    <!-- Vídeo do YouTube responsivo -->
    <section class="video-container">
      <iframe 
        width="560" 
        height="315" 
        src="https://www.youtube.com/embed/lw7xIB0kPCo?si=bHnRpd8Ke7xyE2zw" 
        title="YouTube video player" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerpolicy="strict-origin-when-cross-origin" 
        allowfullscreen
      ></iframe>
    </section>
  </div>
</template>

<script setup>
import BannerPrincipal from '../components/BannerPrincipal.vue'
import FeedNoticias from '../components/FeedNoticias.vue'
</script>

<style scoped>
.home {
  display: grid;
  gap: 30px;
  max-width: 1100px;
  margin: 40px auto;
  padding: 0 20px;
}

.video-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  aspect-ratio: 16 / 9;
}

.video-container iframe {
  width: 100%;
  height: 100%;
  border-radius: 12px;
}
</style>
