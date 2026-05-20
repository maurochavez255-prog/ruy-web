<script setup lang="ts">
import { RouterLink } from 'vue-router'

// Definimos la lista de enlaces en JavaScript
// Esto es mucho más limpio que escribir uno por uno en el HTML
const links = [
    { name: 'HOME', path: '/' },
    { name: 'DISCOGRAPHY', path: '/Discography' },
    { name: 'MEDIA', path: '/Media' },
    { name: 'WORKSHOP', path: '/Workshop' },
    { name: 'PRESS', path: '/Press' },
    { name: 'BIO', path: '/Bio' }
]
</script>



<template>

    <nav class="barra">

        <img src="@/assets/IdentidadEscritorio.svg" />



        <div class="navegacion">
            <RouterLink v-for="link in links" :key="link.name" :to="link.path" class="nav-boton">

                {{ link.name }}
            </RouterLink>
        </div>

    </nav>

</template>







<style scoped>
h1 {
    color: rgb(0, 0, 0);
}



.nav-boton {
    font-family: 'Roboto', sans-serif;
    font-weight: 500;
    letter-spacing: 0.5px;
}




nav {

    background-color: white;
    /* Según tu imagen de referencia */
    display: flex;
    justify-content: space-around;
    /* Separa el logo de los links */
    align-items: center;
    padding: 1rem 2rem;
    border-bottom: 1px solid #e2e8f0;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: black;
    gap: 1rem;


    .navegacion {
        display: flex;
        gap: 1.5rem;
        /* Espacio entre botones */
    }
}
</style>