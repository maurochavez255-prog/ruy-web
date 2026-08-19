<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
    title: string
    poster: string
    youtubeUrl: string
}>()

const cardRef = ref<HTMLElement | null>(null)
const isActive = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    if (isTouchDevice) {
        observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    isActive.value = true
                } else {
                    isActive.value = false
                }
            })
        }, {
            threshold: 0.9
        })

        if (cardRef.value) {
            observer.observe(cardRef.value)
        }
    }
})

onUnmounted(() => {
    if (observer && cardRef.value) {
        observer.unobserve(cardRef.value)
    }
})

// NUEVO: Función para manejar el clic y dar tiempo a la animación
const handleClick = (e: MouseEvent) => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    // Si estamos en móvil, detenemos la navegación inmediata
    if (isTouchDevice) {
        e.preventDefault();

        // Esperamos 150ms (tiempo suficiente para ver el CSS :active) y luego abrimos la URL
        setTimeout(() => {
            window.open(props.youtubeUrl, '_blank');
        }, 150);
    }
}
</script>

<template>
    <a ref="cardRef" :href="youtubeUrl" target="_blank" :class="['movie-card', { 'is-active': isActive }]"
        :aria-label="'Ver trailer de ' + title" @click="handleClick">


        <!-- Contenedor de la imagen y la capa de hover -->
        <div class="poster-wrapper">
            <img :src="poster" :alt="title" class="poster-image" />
            <div class="hover-overlay">
                <div class="play-circle">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" stroke="currentColor"
                        stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
                        <polygon points="8,5 19,12 8,19" />
                    </svg>
                </div>
            </div>
        </div>
        <div class="card-footer">
            <span class="footer-text">See the trailer on Youtube</span>
        </div>
    </a>

</template>

<style scoped>
/* =========================================
   1. CONTENEDOR PRINCIPAL DE LA TARJETA
   ========================================= */
.movie-card {
    /* Diseño tipo "Polaroid" como en tu Figma */
    background-color: #fcf9fb;
    /* Blanco con un tono súper sutil, puedes cambiar a #ffffff */
    border-radius: 16px;
    padding: 12px 12px 12px 12px;
    /* Margen interior: más espacio abajo para el texto */
    text-decoration: none;
    /* Quitamos el subrayado del enlace */
    display: flex;
    flex-direction: column;
    width: 280px;
    /* Ancho de la tarjeta */
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    cursor: pointer;

    overflow: hidden;
    position: relative;
}

/* HOVER (Escritorio) y SCROLL (Móvil/Observador) */
.movie-card:hover,
.movie-card.is-active {
    transform: translateY(-8px);
    /* Se levanta un poco */
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);

}

/* ESTADO ACTIVE (Cuando el usuario hace clic o tapea) */
.movie-card:active {
    transform: translateY(-4px) scale(0.98);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    transition: transform 0.1s ease, box-shadow 0.1s ease;
}


/* Opcional: Un ligero zoom a la imagen al hacer hover */
.movie-card:hover .poster-image,
.movie-card.is-active .poster-image {
    transform: scale(1.05);
}

.movie-card:active .poster-image {
    filter: brightness(0.8);
    transition: filter 0.05s ease;

}

/* =========================================
   2. CONTENEDOR DE LA IMAGEN
   ========================================= */
.poster-wrapper {
    position: relative;
    border-radius: 8px;
    /* Redondeamos las esquinas de la imagen */
    overflow: hidden;
    /* Evita que la imagen se salga de las esquinas */
    margin-bottom: 16px;
    /* Separación entre la foto y el texto inferior */


    /* Lo ponemos por detrás del footer */
    z-index: 1;

    /* Transición suave para cuando escale */
    transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), border-radius 0.4s ease;

}

/* EFECTO HOVER DE LA TARJETA: 
   Hacemos crecer el wrapper un 10% (escala 1.1). 
   Esto cubrirá el padding de 12px por los lados y por arriba. */
.movie-card:hover .poster-wrapper,
.movie-card.is-active .poster-wrapper {
    transform: scale(1.1);
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
}

.poster-image {
    aspect-ratio: 336 / 405;
    display: block;
    width: 100%;
    /* aspect-ratio: 2 / 3; */
    /* Proporción estándar de póster de cine */
    object-fit: cover;
    transition: transform 0.4s ease;
}

.hover-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    /* Velo oscuro */
    display: flex;
    align-items: center;
    justify-content: center;

    /* Animación de opacidad */
    opacity: 0;
    transition: opacity 0.3s ease;
}

/* El velo aparece cuando hacemos hover en la tarjeta */
.movie-card:hover .hover-overlay,
.movie-card.is-active .hover-overlay {
    opacity: 1;

}


.play-circle {

    width: 60px;
    height: 60px;
    background-color: #D946EF;
    /* Tu color morado */
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;

    box-shadow: 0 4px 15px rgba(217, 70, 239, 0.4);
    border: 2px solid #D946EF;


    /* Animación para que el botón haga "pop" */
    transform: scale(0.5);
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    /* Efecto rebote */
}

.movie-card:hover .play-circle,
.movie-card.is-active .play-circle {
    transform: scale(1);
    margin-left: 2px;
}

/* EFECTO CLICK EN EL BOTÓN DE PLAY */
.movie-card:active .play-circle {
    transform: scale(0.85);
    /* Se reduce un poco respecto a su tamaño original en hover */
    background-color: #A21CAF;
    /* Un morado más oscuro */
    border-color: #A21CAF;
    /* Oscurecemos también el borde */
    box-shadow: 0 2px 8px rgba(162, 28, 175, 0.5);
    /* Sombra más pequeña y oscura */
    transition: all 0.05s ease;
    /* Transición súper rápida para que se sienta como un clic real */
}

.play-circle svg {
    width: 28px;
    height: 28px;
    margin-left: 2px;
    /* Centrado óptico para los triángulos de play */

}



/* =========================================
   4. TEXTO INFERIOR
   ========================================= */
.card-footer {
    text-align: center;



    padding: 4px 12px 4px 12px;
    position: relative;
    z-index: 2;
    background-color: #fcf9fb;
    /* Se coloca POR ENCIMA de la imagen */


}

.footer-text {
    color: #261625;
    /* Hex exacto de Figma (rgb 38, 22, 37) */
    font-size: 14px;
    /* Tamaño exacto */
    font-weight: 500;
    /* Roboto Medium es weight 500 */
    font-family: 'Roboto', sans-serif;
    transition: all 0.3s ease;
}

.movie-card:hover .footer-text,
.movie-card.is-active .footer-text {
    text-decoration: underline;
    text-underline-offset: 5px;
    /* Separa un poco la línea de las letras */
    text-decoration-thickness: 1.5px;
    /* padding: 3rem 0 0 0; */
    text-decoration-color: #653662;
    color: #653662;
    /* Color exacto del subrayado */


}
</style>
