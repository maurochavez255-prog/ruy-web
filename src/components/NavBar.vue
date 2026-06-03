<script setup lang="ts">
import { ref } from 'vue'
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


// / Variable reactiva para saber si el menú móvil
//  está abierto
const isMenuOpen = ref(false)

// Función para alternar el estado (abrir/cerrar)
const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
}
</script>



<template>

    <nav class="barra">
        <img src="@/assets/IdentidadEscritorio.svg" />

        <button class="menu-hamburguesa" @click="toggleMenu" :class="{ 'abierto': isMenuOpen }">
            <span class="linea"></span>
            <span class="linea"></span>
            <span class="linea"></span>
        </button>


        <div class="navegacion" :class="{ 'menu-movil-activo': isMenuOpen }">
            <RouterLink v-for="link in links" :key="link.name" :to="link.path" class="nav-boton"
                @click="isMenuOpen = false">


                {{ link.name }}
            </RouterLink>
        </div>
    </nav>
</template>







<style scoped>
/* ==========================================================================
   ESTILOS PARA ESCRITORIO (PANTALLAS GRANDES)
   ========================================================================== */

nav.barra {

    background-color: white;
    /* Según tu imagen de referencia */
    display: flex;
    justify-content: space-around;
    /* Separa el logo de los links */
    align-items: center;
    padding: 0.2rem 3rem;
    border-bottom: 1px solid #e2e8f0;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: black;
    gap: 1rem;


    .navegacion {
        display: flex;
        gap: 2.5rem;
        /* Espacio entre botones */
    }

}

.nav-boton {
    font-family: 'Roboto', sans-serif;
    font-weight: 500;
    letter-spacing: 1px;
    transition: color 0.3s ease;
    display: inline-block;
    padding: 10px 24px;
    /* Espacio interno para que parezca un botón ancho */
    border-radius: 9999px;
    /* Estado base (Inactivo) */
    color: #4E444B;
    /* Un gris oscuro para el texto (ej. #333 o #4A5568) */
    background-color: transparent;
    /* Sin fondo al inicio */
    transition: background-color 0.3s ease, color 0.3s ease;
}


/* Efecto HOVER: Cuando pasas el mouse por encima (como DISCOGRAPHY) */
.nav-boton:hover {
    background-color: #f1f1f1;
    /* Un gris muy clarito como fondo (ej. Slate 100 o similar) */
    color: #4E444B;
    /* Mantenemos el texto oscuro */
}

/* Efecto CLICK: "un gris más fuerte cuando le doy click" */
.nav-boton:active {
    background-color: #e0e0e0;
    /* Un gris un poco más oscuro al presionar */
}

.nav-boton.nav-boton.router-link-exact-active {
    background-color: #E2DFFF;
    /* Tu color lila/lavanda claro exacto (ej. #D6BCFA o #d1c9f3) */
    color: #4E444B;
    /* Texto oscuro sobre el fondo claro */
}

/* Ocultamos el botón hamburguesa por defecto en computadoras */
.menu-hamburguesa {
    display: none;
}


/* ==========================================================================
   PUNTO DE RUPTURA: 800px (DISEÑO MÓVIL Y TABLET)
   ========================================================================== */

@media (max-width: 800px) {

    /* Reajustamos la barra para mandar el botón a la esquina opuesta al logo */
    nav.barra {
        justify-content: space-between;
        padding: 1rem 2rem;
    }

    .menu-hamburguesa {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        width: 30px;
        height: 21px;
        background: transparent;
        border: none;
        cursor: pointer;
        padding: 0;
        z-index: 101;
    }

    .linea {
        width: 100%;
        height: 3px;
        background-color: #333;
        border-radius: 2px;
        transition: all 0.3s ease;
    }

    .menu-hamburguesa.abierto .linea:nth-child(1) {
        transform: translateY(9px) rotate(45deg);
    }

    .menu-hamburguesa.abierto .linea:nth-child(2) {
        opacity: 0;
        /* Desaparece la línea del medio */
    }

    .menu-hamburguesa.abierto .linea:nth-child(3) {
        transform: translateY(-9px) rotate(-45deg);

    }

    nav.barra .navegacion {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        /* Se despliega justo abajo de la barra blanca */
        left: 0;
        width: 100%;
        background-color: white;
        padding: 2rem 0;
        gap: 1rem;
        align-items: center;
        border-bottom: 1px solid #e2e8f0;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);

        /* Efecto de cortina: oculto por defecto */
        opacity: 0;
        pointer-events: none;
        transform: translateY(-10px);
        transition: all 0.3s ease;
    }

    /* Cuando Vue le añade la clase activada por el botón clickeado */
    nav.barra .navegacion.menu-movil-activo {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(0);
    }

    /* Hacemos que las píldoras ocupen un ancho cómodo en móvil */
    .nav-boton {
        width: 80%;
        text-align: center;
    }
}
</style>