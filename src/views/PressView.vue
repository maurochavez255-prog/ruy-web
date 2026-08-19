<script setup lang="ts">
// Por ahora puede estar vacío, pero el archivo DEBE tener la etiqueta <template>
import Articlescard from '@/components/Articlescard.vue';
import articles from '@/assets/data';
import { ref, computed } from 'vue'
import textura from '@/assets/Texturas.png'
import texturaTopmobile from '@/assets/top_grainy_effect_movil.webp'


// 1. EL ESTADO (La memoria): Guarda qué botón está activo
const currentFilter = ref('newest')

// 2. PROPIEDAD COMPUTADA: Reacciona cuando cambia el botón
const displayedArticles = computed(() => {
    // Hacemos una copia del arreglo original usando [...articlesData]
    // para no modificar el archivo original.
    if (currentFilter.value === 'newest') {
        // .slice(0, 4) significa: "Corta desde la posición 0 hasta la 4 (sin incluir la 4)".
        // Esto te entregará exactamente las noticias 1, 2, 3 y 4 de tu archivo data.ts.
        return articles.slice(0, 4);

    } else {
        // .slice(4) (con un solo número) significa: "Corta desde la posición 4 hasta el final".
        // Esto oculta las 4 primeras y muestra absolutamente todas las que queden en tu lista.
        return articles.slice(4);

        // NOTA: Si en la pestaña "Oldest" además de mostrar las restantes 
        // quieres que aparezcan al revés (la más vieja de todas primero), 
        // puedes usar esto en su lugar:
        // return articlesData.slice(4).reverse();
    }
});


</script>


<template>
    <div class="page" :style="{
        '--textura-junta': `url(${textura})`, '--textura-top':
            `url(${texturaTopmobile})`
    }">
        <div class="container">
            <h1>PRESS</h1>
            <div class="toggle-container">


                <button class="toggle-btn" :class="{ active: currentFilter === 'oldest' }"
                    @click="currentFilter = 'oldest'">
                    <span v-if="currentFilter === 'oldest'" class="check-icon">✓</span>
                    Oldest
                </button>

                <button class="toggle-btn" :class="{ active: currentFilter === 'newest' }"
                    @click="currentFilter = 'newest'">
                    <span v-if="currentFilter === 'newest'" class="check-icon">✓</span>
                    Newest
                </button>






            </div>
            <div class="article-grid">
                <Articlescard v-for="(article, index) in displayedArticles" :key="index" :article="article" />

            </div>
        </div>
    </div>
</template>

<style scoped>
/* ==========================================
   ESTILOS DE PÁGINA
   ========================================== */

.page {
    background-color: rgba(0, 0, 0, 0.3);
    background-blend-mode: overlay;
    position: relative;
    overflow: hidden;
}

.page::before {
    content: "";

    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 800px;
    background-image: var(--textura-junta);
    background-size: 100% auto;
    background-position: top center;
    opacity: 1;
    background-repeat: no-repeat;
    pointer-events: none;
    z-index: 0;
    mix-blend-mode: color-dodge;
    /* Difuminado de arriba (visible) hacia abajo (transparente) */
    -webkit-mask-image: linear-gradient(to bottom, #000 40%, transparent 100%);
    mask-image: linear-gradient(to bottom, #000 40%, transparent 100%);
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 6rem 2rem;

}



/* ==========================================
   LAYOUT DEL ENCABEZADO
   ========================================== */


h1 {
    height: max-content;

    padding: 0rem 1rem 1rem 0rem;
    font-family: 'Staatliches', sans-serif;
    font-size: clamp(3.5rem, 5vw, 6rem);

    letter-spacing: 2px;
    opacity: 1;
    text-align: left;
    letter-spacing: 2px;
    line-height: 1;
    z-index: 1;

}


/* ==========================================
   ESTILOS DEL TOGGLE (BOTONES)
   ========================================== */
.toggle-container {
    display: flex;
    flex-direction: row-reverse;
    margin-bottom: 2rem;
    /* Fondo gris/transparente de la píldora */

    border-radius: 30px;
    padding: 0.25rem;
    /* Un pequeño padding interno para que el botón no toque los bordes */
    z-index: 1
}

.toggle-btn {
    background: transparent;
    border: none;
    color: rgba(255, 255, 255, 0.6);
    /* Gris claro para el inactivo */
    font-family: 'Roboto', sans-serif;
    font-size: 1rem;
    padding: 0.6rem 1.5rem;
    border-radius: 25px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    /* Espacio entre el check y la palabra */
    transition: all 0.3s ease;
    /* Transición súper suave al cambiar de color */
    z-index: 1
}

/* Efecto hover al pasar el ratón por los botones inactivos */
.toggle-btn:hover {
    color: #ffffff;
}

/* El estilo cuando el botón está ACTIVO */
.toggle-btn.active {
    background-color: #F0B3E7;
    /* Tu color rosa/lila */
    color: #000000;
    /* Letras negras para contrastar como en tu Figma */
    font-weight: 500;
}

.check-icon {
    font-size: 0.9rem;
    font-weight: bold;
}


/* ==========================================
   CUADRÍCULA (GRID)
   ========================================== */
.article-grid {
    display: grid;
    /* Esto hace que las tarjetas se acomoden solas. Mínimo 300px, máximo lo que puedan */
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    align-items: center;
    gap: 2rem;


}



@media (max-width: 768px) {
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 5rem 1.5rem;


    }


    .page::before {


        top: 0;

        height: 400px;
        background-image: var(--textura-top);
        background-size: 100% auto;
        background-position: top;

        background-repeat: no-repeat;
        pointer-events: none;
        z-index: 0;
        mix-blend-mode: color-dodge;
        opacity: 0.8;
    }




}
</style>