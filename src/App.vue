<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue';
import Footer from './components/Footer.vue';
</script>

<template>

  <div class="site-container">
    <header>
      <NavBar />

      <RouterView />


    </header>



    <main>
      <h1 class="bg-red-600"> Este es mi projecto</h1>

    </main>



    <Footer />
  </div>

</template>
<style scoped>
.site-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  /* 100vh = El 100% de la altura de la pantalla del usuario */
}

.main-content {
  flex: 1;
  /* Esto es magia: le dice a esta caja que crezca todo lo que pueda 
              hasta empujar al footer al final */
}
</style>