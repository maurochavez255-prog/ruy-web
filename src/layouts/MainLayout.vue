<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import NavBar from '../components/NavBar.vue';
import Footer from '../components/Footer.vue';
</script>

<template>

    <div class="site-container">
        <NavBar class=" anim-nav" />
        <header>

            <RouterView />


        </header>



        <main>


        </main>



        <Footer />
    </div>

</template>
<style scoped>
header {
    margin-top: 5rem;


}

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




@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-50px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* 2. Declaramos la clase que se acoplará al NavBar */
.anim-nav {
    opacity: 0;
    /* Empieza invisible para que no parpadee */
    /* Se ejecuta por 1 segundo, de forma suave, con 0.5s de retraso, y se queda fija al terminar (forwards) */
    animation: slideDown 1s cubic-bezier(0.25, 1, 0.5, 1) 0.5s forwards;
}
</style>