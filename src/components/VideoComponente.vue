<template>
  <section id="video" class="video-container">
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
</template>

<script setup></script>

<style scoped>
.video-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin: 40px 0;
}

.video-container iframe {
  width: 100%;
  height: 100%;
  border-radius: 12px;
}
</style>
