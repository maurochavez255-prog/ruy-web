svg
<script setup lang="ts">
// Por ahora puede estar vacío, pero el archivo DEBE tener la etiqueta <template>
import { ref, onMounted } from 'vue'

// ==========================================
// IMPORTS DE VUE (Escritorio)
// ==========================================
import heroDesktop from '@/assets/W.hero.webp'
import heroMobile from '@/assets/W.mobilehero.webp'
import simbolo from '@/assets/simbolito.svg'
import video1Thumb from '@/assets/video1-thumb.jpg'
import video2Thumb from '@/assets/video2-thumb.jpg'
import video3Thumb from '@/assets/video3-thumb.jpg'

import texturaIzq from '@/assets/texture-left3x.webp'
import texturaDer from '@/assets/texture-right3x.webp'

// ¿Por qué hacemos esto? En lugar de copiar y pegar el código HTML del video 3 veces,
// creamos un "estado" (datos) con la información. Vue se encarga de dibujar el HTML por nosotros.

const videoReferences = ref([
    {
        title: "La Comparsa",
        image: video1Thumb,
        url: "https://www.youtube.com/watch?v=OmCU0cB-_ys",
    },
    {
        title: "Blue de Marieta",
        image: video2Thumb,
        url: "https://www.youtube.com/watch?v=FYwya07xJcg",
    },
    {
        title: "La Viña del Señor",
        image: video3Thumb,
        url: "https://www.youtube.com/watch?v=c81gghp2Gfc"
    }
]);
// 1. Variable para el estado de botón "presionado" (Toque en móvil)
const pressedVideo = ref<number | null>(null)

const handleClick = (e: MouseEvent, index: number, url: string) => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    // Si estamos en un dispositivo móvil/táctil
    if (isTouchDevice) {
        e.preventDefault(); // Detenemos la navegación instantánea
        pressedVideo.value = index; // Activamos el estado 'is-pressed' visualmente

        // Esperamos 150ms a que se ejecute la animación CSS del botón y abrimos el enlace
        setTimeout(() => {
            window.open(url, '_blank');
            pressedVideo.value = null; // Reseteamos el estado
        }, 150);
    }
}

// 3. Observador para el "Hover" automático al hacer scroll en móvil
onMounted(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    // Solo activamos el observador de scroll si es un dispositivo táctil
    if (isTouchDevice) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('mobile-hover');
                } else {
                    entry.target.classList.remove('mobile-hover');
                }
            });
        }, {
            rootMargin: "-30% 0px -30% 0px"
        });
        // Le decimos al observador que vigile todas las tarjetas de video
        const cards = document.querySelectorAll('.video-card');
        cards.forEach(card => observer.observe(card));
    }
});



</script>


<template>
    <main class="workshops-page">

        <!-- 1era Parte: HERO SECTION -->
        <section class="hero-section" :style="{
            '--bg-desktop': `url(${heroDesktop})`,
            '--bg-mobile': `url(${heroMobile})`
        }">
            <div class="hero-content">
                <h1>WORKSHOPS</h1>
                <!-- Aquí usamos el texto en inglés nativo que corregimos anteriormente -->
                <p>
                    In addition to his performance career, Ruy Adrián López-Nussa is a highly sought-after educator who
                    leads numerous workshops and masterclasses. Each year, his sessions captivate music
                    enthusiasts especially drummers.
                </p>
                <p>
                    Notable highlights among his educational projects include the Stanford Jazz Festival and the
                    specialized Cuban music workshops he co-hosts alongside his older brother, Harold López-Nussa.
                </p>

                <div class="hero-actions">
                    <span>Go down to see more <img :src="simbolo" alt="viñeta" class="viñeta"> </span>
                    <a href="#available-workshops" class="magenta-link">Available Workshops</a>
                </div>
            </div>
        </section>

        <!-- 2da Parte: REFERENCES -->
        <section class="references-section" :style="{
            '--texture-left': `url(${texturaIzq})`,
            '--texture-right': `url(${texturaDer})`
        }">
            <h2 class="section-subtitle">REFERENCES</h2>

            <!-- Usamos CSS Grid para esta cuadrícula -->
            <div class="references-grid">

                <!-- Fila 1: Videos (Renderizados dinámicamente con v-for) -->
                <a v-for="(video, index) in videoReferences" :key="index" :href="video.url" target="_blank"
                    rel="noopener noreferrer" class="video-card" :class="{ 'is-pressed': pressedVideo === index }"
                    @click="handleClick($event, index, video.url)">
                    <div class="video-thumbnail">
                        <img :src="video.image" :alt="video.title">
                        <div class="play-btn">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" stroke="currentColor"
                                stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
                                <polygon points="8,5 19,12 8,19" />
                            </svg>
                        </div>
                    </div>
                    <p class="caption">"{{ video.title }}" - MasterClass{{ index + 1 }}</p>
                </a>

                <!-- Fila 2: Posters de Festivales -->
                <div class="poster-card vertical-poster">
                    <img src="@/assets/atelier-poster.webp" alt="Atelier de Musique Cubaine">
                </div>

                <div class="poster-card horizontal-poster">
                    <img src="@/assets/stanford-poster.webp" alt="Stanford Jazz Festival">
                    <div class="poster-info">
                        <p>Stanford Jazz Festival & Workshops/ 2023</p>
                        <a href="https://stanfordjazz.org/stanford-jazz-festival/" target="_blank"
                            rel="noopener noreferrer" class="magenta-link-small">See more about
                            it</a>
                    </div>
                </div>

            </div>
        </section>

        <!-- 3era Parte: AVAILABLE WORKSHOPS -->
        <section id="available-workshops" class="available-section">

            <div class="divider ">
                <div class=" linea linea-1"></div>
                <div class="linea linea-2"></div>
                <div class="linea linea-3"></div>
                <div class="linea linea-4"></div>
                <div class="linea linea-5"></div>
            </div>



            <h2 class="section-subtitle"> WORKSHOPS AVAILABLE</h2>

            <!-- Contenedor del Carrusel -->
            <div class="carousel-container">
                <!-- <button class="nav-btn prev">◀</button> -->

                <div class="carousel-slide">
                    <img src="@/assets/coming soon.webp" alt="Coming Soon">
                    <div class="slide-overlay">
                        <!-- <h3>Coming<br><strong>soon</strong></h3> -->
                    </div>
                </div>

                <!-- <button class="nav-btn next">▶</button> -->
            </div>

            <div class="carousel-dots">
                <span class="dot active"></span>
            </div>
        </section>

    </main>
</template>





<style scoped>
/* ESTILOS GENERALES Y VARIABLES */
.workshops-page {

    /* Fondo oscuro base */
    color: #fff;
    font-family: 'Roboto', sans-serif;
    --color-accent: #c400c4;
    padding-top: 1rem;
}



.section-subtitle {
    /* text-wrap: nowrap; */
    font-size: clamp(1.8rem, 3vw, 3rem);
    font-weight: 400;
    text-align: center;
    /* color: var(--color-accent); */
    color: #330833;
    letter-spacing: 2px;
    margin-bottom: 4.5rem;
}

.magenta-link {
    color: #F0B3E7;
    /* Ajusta a tu magenta exacto */
    text-wrap: nowrap;

    margin-left: 1rem;
}

.magenta-link:hover {
    /* Ajusta a tu magenta exacto */
    text-decoration: underline;
    text-decoration-thickness: 1.5px;
    /* Equivalente al grosor que ajustaste */
    text-underline-offset: 5px;
    /* Separa la línea hacia abajo para que no quede pegada */
    text-decoration-color: #F0B3E7;
    /* Color exacto del subrayado */

}

.magenta-link-small:hover {
    text-decoration: underline;
    color: #F0B3E7;
    text-decoration-thickness: 1.5px;
    /* Equivalente al grosor que ajustaste */
    text-underline-offset: 5px;
    /* Separa la línea hacia abajo para que no quede pegada */
    text-decoration-color: #F0B3E7;


}

/*---------------------------
Estilos del DIVIDER 
-------------------------*/
/* Contenedor del nuevo divisor de 5 líneas */
.divider {
    display: flex;
    flex-direction: column;
    width: 100vw;
    gap: 7px;
    margin-bottom: 5rem;
    /* Separación vertical fina entre las líneas */
    position: relative;
    z-index: 2;


    /* La máscara crea el suavizado transparente en los extremos izquierdo y derecho */
    mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
}

/* Estilo base de las líneas con su degradado de gris a negro */
.linea {
    width: 100%;
    background: linear-gradient(to right, #ececec, #1D1D1B);
}

.primer_divider .linea {
    background: linear-gradient(to left, #ececec, #1D1D1B);
}

/* Grosores decrecientes milimétricos */
.linea-1 {
    height: 2.5px;
}

.linea-2 {
    height: 2.0px;
}

.linea-3 {
    height: 1.5px;
}

.linea-4 {
    height: 1.0px;
}

.linea-5 {
    height: 1.0px;
}






/* 1. HERO SECTION */
.hero-section {
    min-height: 80vh;

    background-image: linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.1)), var(--bg-desktop), linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent);
    background-blend-mode: multiply;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    padding: 0 18%;
}

.hero-content {
    max-width: 600px;
    /*background: rgba(0, 0, 0, 0.4);*/
    /* Sutil oscurecimiento para leer mejor */
    padding: 1rem 2rem 3.5rem 2rem;
    border-radius: 8px;
}

.hero-content h1 {
    font-family: 'Staatliches', sans-serif;
    font-size: 6rem;
    line-height: 1;
    margin-bottom: 4rem;
    font-size: clamp(3rem, 5vw, 6rem);
    text-align: left;

}

.hero-content p {
    margin-bottom: 1.0rem;
    line-height: 1.8;
    color: #ddd;
    font-size: 1.4rem;
}

span {
    font-size: 1.4rem;
    display: flex;
    gap: 8px;
}

.hero-actions {
    margin-top: 2rem;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
}

/* 2. REFERENCES (Magia de CSS Grid) */
.references-section {
    padding: 5rem 10%;
    background: linear-gradient(to bottom, #d9d9d9 0%, #494949 100%);
    /* Simula tu fondo con ruido */
    color: #111;
    position: relative;
}

.references-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;

    background-image: var(--texture-left), var(--texture-right);
    background-position:
        left center,
        /* Textura izq pegada a la izquierda */
        right center;
    /* Textura der pegada a la derecha */

    background-repeat: no-repeat;

    /* Definimos el tamaño. Generalmente 'contain' o un tamaño fijo en px 
      es mejor para estas texturas de bordes para que no se deformen. */
    background-size: contain;

    /* Ajusta la opacidad si son muy fuertes (como en tu captura) */
    opacity: 0.6;
    pointer-events: none;
    z-index: 0;
    mix-blend-mode: overlay;


}

.references-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    /* 3 columnas iguales en escritorio */
    gap: 2rem;
}

/* Tarjetas de Video */
.video-card {
    text-align: center;
    cursor: pointer;
    text-decoration: none;
    /* Quita el subrayado por defecto de los enlaces <a> */
    color: inherit;
    /* Mantiene el color del texto original */
    display: block;
    /* Asegura que el enlace ocupe todo el bloque */
}

.play-btn {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.6);
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    cursor: pointer;
    transition: all 0.3s ease;

    /* Añade estas dos líneas para centrar perfectamente el icono '▶' al ser un <div> */
    display: flex;
    align-items: center;
    justify-content: center;
}




/* ==============================================
   2. EL EFECTO HOVER Y PRESIONADO
   ============================================== */

/* --- A. HOVER EN ESCRITORIO (Solo PC) --- */

@media (hover: hover) {
    .video-card:hover .video-thumbnail img {
        filter: brightness(0.4);
    }

    .video-card:hover .play-btn {
        transform: translate(-50%, -50%) scale(1.2);
        background-color: #D946EF;
        /* Magenta Brillante */
        box-shadow: 0 4px 15px rgba(217, 70, 239, 0.4);
    }
}

/* --- B. HOVER AUTOMÁTICO EN MÓVIL (Por Scroll) --- */
@media (max-width: 768px) {

    /* Usamos la clase que inserta nuestro JS al pasar por el centro */
    .video-card.mobile-hover .video-thumbnail img {
        filter: brightness(0.4);
    }

    .video-card.mobile-hover .play-btn {
        transform: translate(-50%, -50%) scale(1.2);
        background-color: #D946EF;
        /* Magenta Brillante */
        box-shadow: 0 4px 15px rgba(217, 70, 239, 0.4);
    }
}


/* --- C. ESTADO PRESIONADO (Click en PC o Toque en Móvil) --- */
/* Esta regla va al final para que mande sobre las de arriba al hacer clic */
.video-card:active .play-btn,
.video-card.is-pressed .play-btn {
    background-color: #6a4060;
    /* Morado mucho más oscuro */
    transform: translate(-50%, -50%) scale(0.95);
    /* Se hunde un poco */
    box-shadow: none;
    /* Quitamos el brillo exterior */
    transition: all 0.05s ease;
    /* El clic debe ser instantáneo */
}

/* Oscurecemos aún más la foto al presionar para dar feedback táctil */
.video-card:active .video-thumbnail img,
.video-card.is-pressed .video-thumbnail img {
    filter: brightness(0.2);
    transition: filter 0.05s ease;
}




.video-thumbnail {
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 1rem;
}

.video-thumbnail img {
    width: 100%;
    display: block;
    /* Le decimos a la imagen que cuando cambie su brillo, lo haga suavemente en 0.3 segundos */
    transition: filter 0.3s ease;
}



.caption {
    font-size: 0.9rem;
    color: #333;
}

/* Posteres inferiores */
.horizontal-poster {
    grid-column: span 2;
    /* ¡CLAVE! Esto hace que el poster de Stanford ocupe 2 columnas */
}

.poster-card img {
    width: 100%;
    border-radius: 8px;
    display: block;
}

.poster-info {
    display: flex;
    justify-content: space-between;
    margin-top: 0.5rem;
    color: #fff;
    /* Porque el fondo se vuelve oscuro aquí */
}

.magenta-link-small {
    color: #F0B3E7;


    font-weight: 500;
    font-size: 0.9rem;
}

/* 3. AVAILABLE WORKSHOPS */
.available-section {
    padding: 0 0 5.5rem 0;
    background: linear-gradient(to bottom, #494949 0%, #131313 100%);
}

.carousel-container {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    max-width: 800px;
    margin: 0 auto;
}

.carousel-slide {
    position: relative;
    border-radius: 12px;
    overflow: hidden;
    width: 80%;
}

.carousel-slide img {
    width: 100%;
    display: block;
    opacity: 0.8;
    /* Para el efecto de "Próximamente" */
}

.slide-overlay {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
}

.slide-overlay h3 {
    font-size: 3rem;
    color: #6a4060;
    /* Magenta oscuro */
    font-style: italic;
}

.nav-btn {
    background: rgba(255, 255, 255, 0.1);
    border: none;
    color: white;
    padding: 1rem;
    border-radius: 50%;
    cursor: pointer;
}

.carousel-dots {
    text-align: center;
    margin-top: 1.5rem;
}

.dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    background-color: #D946EF;
    border-radius: 50%;
}

/* --- RESPONSIVE DESIGN (VERSIÓN MÓVIL) --- */
@media (max-width: 768px) {
    .references-section {
        padding: 3.5rem 10%;

    }

    .carousel-slide {
        padding: 0 5%;
    }

    .hero-content {
        padding: 0;
    }

    .hero-content p {
        font-size: 1.05rem;
    }

    .hero-content h1 {
        text-align: left;
        margin-bottom: 2rem;
    }

    span {

        font-size: 1rem;
        display: flex;

    }

    .hero-section {
        padding: 3.5rem 1.5rem 2.5rem 1.5rem;
        text-align: left;

        background-image: linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), var(--bg-mobile), linear-gradient(to right, rgba(0, 0, 0, 0.9), transparent);
        background-blend-mode: multiply;
        background-size: cover;
        min-height: auto;
        background-position: top;
        align-items: flex-start;

    }


    .hero-actions {
        display: flex;
        flex-direction: row;
        gap: 1rem;
    }

    .magenta-link {
        font-weight: 500;
        margin-left: 0;
    }

    .magenta-link-small {
        text-align: center;
    }

    .references-section::before {

        /* 1. Tamaño fijo para que la textura conserve nitidez */
        background-size: auto;
        /* 2. Se repite tipo mosaico a lo largo de toda la pantalla */
        background-repeat: repeat;

        background-position: left right;
        z-index: 0;
        opacity: 0.2;
        mix-blend-mode: overlay;

    }

    /* Cambiamos la cuadrícula de 3 columnas a 1 sola columna para móviles */
    .references-grid {
        grid-template-columns: 1fr;
    }

    .horizontal-poster {
        width: 100%;
        grid-column: span 1;
        /* En móvil, ya no ocupa 2 columnas, solo 1 como los demás */
    }

    .poster-info {
        flex-direction: row;
        align-items: center;
        gap: 0.5rem;
        display: flex;
    }

    .divider {
        margin-bottom: 3.5rem;
    }

    .section-subtitle {

        margin-bottom: 2.5rem;


    }

}
</style>