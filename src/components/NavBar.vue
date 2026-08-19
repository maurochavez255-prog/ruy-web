<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

const links = [
    { name: 'HOME', path: '/' },
    { name: 'DISCOGRAPHY', path: '/Discography' },
    { name: 'FILM SCORING', path: '/Media' },
    { name: 'WORKSHOP', path: '/Workshop' },
    { name: 'PRESS', path: '/Press' },
    { name: 'BIO', path: '/Bio' }
]

const isMenuOpen = ref(false)
const menuRef = ref<HTMLElement | null>(null)

const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
}

const handleClickOutside = (event: MouseEvent) => {
    if (isMenuOpen.value && menuRef.value && !menuRef.value.contains(event.target as Node)) {
        isMenuOpen.value = false
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside)
    window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
    window.removeEventListener('scroll', handleScroll)
})

/* Lógica de ocultar la barra */
const isNavbarHidden = ref(false)
let lastScrollY = 0

const handleScroll = () => {
    // Si la pantalla es más ancha que 1100px (escritorio), nos salimos y no hacemos nada
    if (window.innerWidth > 1100) {
        isNavbarHidden.value = false
        return
    }
    const currentScrollY = window.scrollY

    // Ocultar si bajamos y pasamos de 100px, mostrar si subimos
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        isNavbarHidden.value = true
    } else {
        isNavbarHidden.value = false
    }

    lastScrollY = currentScrollY
}
</script>

<template>
    <nav class="barra" :class="{ 'hidden': isNavbarHidden }">
        <img src="@/assets/IdentidadEscritorio.svg" id="identidadRuy" />

        <button class="menu-hamburguesa" @click.stop="toggleMenu" :class="{ 'abierto': isMenuOpen }">
            <span class="linea"></span>
            <span class="linea"></span>
            <span class="linea"></span>
        </button>

        <div ref="menuRef" class="navegacion" :class="{ 'menu-movil-activo': isMenuOpen }">
            <RouterLink v-for="link in links" :key="link.name" :to="link.path" class="nav-boton"
                @click="isMenuOpen = false">
                {{ link.name }}
            </RouterLink>
        </div>
    </nav>
</template>

<style scoped>
/* ==========================================================================
   ESTILOS PARA ESCRITORIO
   ========================================================================== */
nav.barra {
    background-color: white;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 0.2rem 1rem;
    border-bottom: 1px solid #e2e8f0;
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 900;
    gap: 1rem;
    transition: top 0.4s cubic-bezier(0.25, 1, 0.5, 1);
}



.navegacion {
    display: flex;
    gap: 1.5rem;
    align-items: center;
}

.nav-boton {
    font-family: 'Roboto', sans-serif;
    font-weight: 500;
    letter-spacing: 1px;
    display: inline-block;
    padding: 8px 14px;
    border-radius: 9999px;
    color: #4E444B;
    background-color: transparent;
    transition: background-color 0.3s ease, color 0.3s ease;
    text-wrap: nowrap;
}

.nav-boton:hover {
    background-color: #f1f1f1;
    color: #4E444B;
}

.nav-boton:active {
    background-color: #e0e0e0;
}

.nav-boton.router-link-exact-active {
    background-color: #E2DFFF;
    color: #4E444B;
}

.menu-hamburguesa {
    display: none;
}

/* ==========================================================================
   PUNTO DE RUPTURA MÓVIL Y TABLET (Menor a 1100px)
   ========================================================================== */
@media (max-width: 1100px) {
    nav.barra {
        justify-content: space-between;
        padding: 0.5rem 1rem;
        position: fixed;
        top: 0;
        z-index: 900;
        transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
    }

    nav.barra.hidden {
        top: -110px;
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
    }

    .menu-hamburguesa.abierto .linea:nth-child(3) {
        transform: translateY(-9px) rotate(-45deg);
    }

    nav.barra .navegacion {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background-color: white;
        padding: 1rem 0;
        gap: 1rem;
        align-items: center;
        border-bottom: 1px solid #e2e8f0;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
        opacity: 0;
        pointer-events: none;
        transform: translateY(-10px);
        transition: all 0.4s ease;
    }

    nav.barra .navegacion.menu-movil-activo {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(0);
    }

    .nav-boton {
        width: 80%;
        text-align: center;
    }

    #identidadRuy {
        max-width: 75%;
    }
}
</style>