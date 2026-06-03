<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import NavBar from '../components/NavBar.vue';
import Footer from '../components/Footer.vue';
</script>

<template>

    <div class="site-container">
        <header>
            <NavBar />

            <RouterView />


        </header>



        <main>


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

    width: 100%;
    /* Tu degradado lineal base de gris a casi negro */
    background: linear-gradient(to bottom, #C6C6C5 0%, #696967 43%, #1D1D1B 100%);
    color: #ffffff;

}

.main-content {
    flex: 1;
    /* Esto es magia: le dice a esta caja que crezca todo lo que pueda 
              hasta empujar al footer al final */
}
</style>