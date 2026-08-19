<script setup lang="ts">
import { ref, onMounted } from 'vue'

import FondoPolvillo from '@/assets/disc_image1_desktop.webp'
import TopGrain from '@/assets/top_grainy_effect_movil.webp'
import texturaIzq from '@/assets/texture-left3x.webp'
import texturaDer from '@/assets/texture-right3x.webp'

interface Album {
    id: number
    title: string
    coverUrl: string
    spotifyUrl: string
    year?: string
    type?: 'album' | 'single'
}

interface CollabYear {
    year: string
    albums: Album[]
}

// 1. Datos de Discos Principales
const mainAlbums = ref<Album[]>([
    {
        id: 1,
        title: 'Traficando',
        coverUrl: '/Discos/traficando.jpg',
        spotifyUrl: 'https://music.apple.com/us/album/de-ruydoso-a-san-francisco-single/1889920301',
        year: '2023',
        type: 'single'
    },
    {
        id: 2,
        title: 'Los 3 Mosqueteros',
        coverUrl: '/Discos/Lostres mosqueteros.webp',
        spotifyUrl: 'https://music.apple.com/us/album/los-3-mosqueteros/1624812546',
        year: '2022',
        type: 'album'
    },
    {
        id: 3,
        title: '2 Lenguajes',
        coverUrl: '/Discos/2lenguajes.webp',
        spotifyUrl: 'https://music.apple.com/us/album/dos-lenguajes-en-vivo/1547698982',
        year: '2021',
        type: 'album'
    },
    {
        id: 4,
        title: 'Hermeto Universal',
        coverUrl: '/Discos/HermetoUniversal.webp',
        spotifyUrl: 'https://open.spotify.com/intl-es/album/7ddtFctVgnlij3HPcGbVPe?si=jyycrR37QSa0Odbner_jUg&nd=1&dlsi=f67ad07b9c024a10',
        year: '2026',
        type: 'album'
    }
])

// 2. Datos de Colaboraciones (Línea de tiempo)

/* ... (Tus datos de timelineData se mantienen exactamente igual) ... */
const timelineData = ref<CollabYear[]>([
    {
        year: '2025', // Este es el año del marcador (puedes poner '2020s' o 'Recientes' si prefieres)
        albums: [
            { id: 101, title: 'Album 1 2025', coverUrl: '/Discos/collab1.webp', spotifyUrl: 'https://open.spotify.com/intl-es/album/1tEFMXDncFNzDKbMSj5vlA', year: '2025' },
            { id: 102, title: 'Album 2 2024', coverUrl: '/Discos/collab2.webp', spotifyUrl: 'https://music.apple.com/us/album/espacio-tribal-en-vivo/1859687328', year: '2024' },
            { id: 103, title: 'Album 3 2023', coverUrl: '/Discos/collab3.webp', spotifyUrl: 'https://open.spotify.com/intl-es/album/09Cqpp4cQW3BaJcGFnru5C', year: '2023' },
            { id: 104, title: 'Album 4 2021', coverUrl: '/Discos/collab4.webp', spotifyUrl: 'https://music.apple.com/us/album/césar-lópez-y-habana-ensemble-jazz-band/1566648758', year: '2021' }
        ]
    },
    {
        year: '2020',
        albums: [
            { id: 201, title: 'Album 1 2020', coverUrl: '/Discos/collab5.webp', spotifyUrl: 'https://music.apple.com/us/album/te-lo-dije/1850052032', year: '2020' },
            { id: 202, title: 'Album 2 2019', coverUrl: '/Discos/collab6.webp', spotifyUrl: 'https://music.apple.com/fr/album/invitation/1485428193?l=en-GB', year: '2019' },
            { id: 203, title: 'Album 3 2018', coverUrl: '/Discos/collab7.webp', spotifyUrl: 'https://music.apple.com/us/album/un-día-cualquiera/1850042980', year: '2018' },
            { id: 204, title: 'Album 4 2016', coverUrl: '/Discos/collab8.webp', spotifyUrl: 'https://music.apple.com/us/album/el-viaje/1850035252', year: '2016' }
        ]
    },
    {
        year: '2015',
        albums: [
            { id: 301, title: 'Album 1 2015', coverUrl: '/Discos/collab9.webp', spotifyUrl: 'https://music.apple.com/es/album/havana-paris-dakar/986317770', year: '2015' },
            { id: 302, title: 'Album 2 2011', coverUrl: '/Discos/collab10.webp', spotifyUrl: 'https://music.apple.com/es/album/el-pais-de-las-maravillas/431062617?i=431062732', year: '2011' },
            { id: 303, title: 'Album 3 2009', coverUrl: '/Discos/collab11.webp', spotifyUrl: 'https://music.apple.com/fr/album/contrastes/1019659939?l=en-GB', year: '2009' },
            { id: 304, title: 'Album 4 2008', coverUrl: '/Discos/collab12.webp', spotifyUrl: 'https://music.apple.com/fr/album/clasicos-de-cuba/299933526?l=en-GB', year: '2008' },
            { id: 305, title: 'Album 5 2007', coverUrl: '/Discos/collab13.webp', spotifyUrl: 'https://music.apple.com/us/album/canciones/639917072', year: '2007' }
        ]
    }
])

// --- NUEVA LÓGICA DE INTERACCIÓN ---
const pressedAlbum = ref<number | null>(null)

const handleClick = (e: MouseEvent, id: number, url: string) => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    if (isTouchDevice) {
        e.preventDefault();
        pressedAlbum.value = id;

        setTimeout(() => {
            window.open(url, '_blank', 'noopener,noreferrer');
            pressedAlbum.value = null;
        }, 150);
    }
}

// 1. Variable para saber qué colaboración está presionada
const pressedCollab = ref<number | null>(null)

// 2. Función de clic táctil para las colaboraciones
const handleCollabClick = (e: MouseEvent, id: number, url: string) => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    if (isTouchDevice) {
        e.preventDefault();
        pressedCollab.value = id;

        setTimeout(() => {
            window.open(url, '_blank', 'noopener,noreferrer');
            pressedCollab.value = null;
        }, 150);
    }
}



// Abre los links de las colaboraciones (sin retraso por ahora)
const openLink = (url: string) => {
    if (url !== '#') window.open(url, '_blank', 'noopener,noreferrer')
}

// Observador para el Hover automático en móvil
onMounted(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    if (isTouchDevice) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-active');
                } else {
                    entry.target.classList.remove('is-active');
                }
            });
        }, {
            threshold: 0.6 // Cuando el 60% del disco esté en pantalla, se activa
        });

        const cards = document.querySelectorAll('.main-album-card');
        cards.forEach(card => observer.observe(card));
    }
});
</script>

<template>
    <main class="discography-page" :style="{

    }">

        <div class="top-grain-overlay" :style="{
            '--texture-top': `url(${TopGrain})`
        }"></div>

        <div class="texture-overlay bg-noise"></div>
        <div class="texture-overlay bg-gradient-purple"></div>

        <section id="discos" class="section-main-albums" aria-labelledby="main-title" :style="{
            '--texture-left': `url(${texturaIzq})`,
            '--texture-right': `url(${texturaDer})`,
            '--texture-polvillo': `url(${FondoPolvillo})`
        }">
            <div class="side-texture side-left"></div>
            <div class="side-texture side-right"></div>

            <div class="container">
                <h1 id="main-title" class="section-title">DISCOGRAPHY</h1>

                <div class="main-albums-grid">
                    <a v-for="album in mainAlbums" :key="album.id" :href="album.spotifyUrl" target="_blank"
                        rel="noopener noreferrer" class="main-album-card"
                        :class="{ 'is-pressed': pressedAlbum === album.id }"
                        @click="handleClick($event, album.id, album.spotifyUrl)">

                        <figure class="album-cover-wrapper">
                            <img :src="album.coverUrl" :alt="`Portada de ${album.title}`" class="album-cover"
                                loading="lazy" />

                            <div class="gradient-overlay"></div>

                            <span class="see-more-text">See More</span>

                            <div class="pro-hover-border"></div>
                        </figure>
                    </a>
                </div>
            </div>
        </section>

        <!-- <hr class="pro-divider" /> -->
        <div class="divider primer_divider">
            <div class="linea linea-1"></div>
            <div class="linea linea-2"></div>
            <div class="linea linea-3"></div>
            <div class="linea linea-4"></div>
            <div class="linea linea-5"></div>
        </div>

        <section class="section-collaborations" aria-labelledby="collab-title" :style="{
            '--texture-polvillos': `url(${FondoPolvillo})`
        }">
            <div class="container2">
                <h2 id="collab-title" class="section-subtitle">COLLABORATIONS</h2>

                <div class="timeline-container">
                    <div class="timeline-track"></div>

                    <div v-for="block in timelineData" :key="block.year" class="timeline-row">
                        <div class="timeline-marker">
                            <div class="marker-icon" aria-hidden="true">v</div>
                            <span class="marker-year">{{ block.year }}</span>
                        </div>

                        <div class="collab-albums-scroller">
                            <a v-for="collab in block.albums" :key="collab.id" :href="collab.spotifyUrl" target="_blank"
                                rel="noopener noreferrer" class="collab-card" tabindex="0"
                                :class="{ 'is-pressed': pressedCollab === collab.id }"
                                @click="handleCollabClick($event, collab.id, collab.spotifyUrl)">

                                <img :src="collab.coverUrl" :alt="collab.title" class="collab-cover" loading="lazy" />
                                <span class="collab-year-label">{{ collab.year }}</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
</template>

<style scoped>
/* =========================================
   VARIABLES PRO (Diseño de Sistema)
========================================= */
.discography-page {
    --color-bg: rgb(31, 31, 31, 0.9);
    --color-text: #ffffff;
    --color-accent: #c400c4;
    --color-accent-glow: rgba(196, 0, 196, 0.4);
    --font-heading: 'Staatliches', 'Arial Black', sans-serif;
    --font-body: 'Roboto', sans-serif;
    --spacing-section: 4rem;

    position: relative;
    background-color: var(--color-bg);
    color: var(--color-text);
    min-height: 100vh;
    overflow-x: hidden;
    /* Cambié hidden por overflow-x: hidden para permitir scroll vertical */
}

/* =========================================
   FONDOS Y TEXTURAS
========================================= */



.texture-overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
}

.bg-gradient-purple {
    background: radial-gradient(circle at 50% 100%, rgba(196, 0, 196, 0.15) 0%, transparent 60%);
}

.container,
.container2 {
    position: relative;
    z-index: 1;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
}

.container2 {
    padding: 0;
}

/* =========================================
   SECCIÓN 1: MAIN ALBUMS
========================================= */


.section-main-albums {
    position: relative;
    padding-top: var(--spacing-section);
    padding-bottom: 6rem;
}

.section-main-albums::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    right: 0;
    background-image: var(--texture-polvillo);
    background-size: cover;

    background-position: center;
    background-repeat: no-repeat;

    opacity: 0.3;


    /* 50% de opacidad */
    z-index: 1;
    /* Coloca la textura por detrás del contenido (.container) */
    pointer-events: none;
    /* Permite hacer clic en los discos sin que la textura estorbe */
}


.side-texture {
    position: absolute;
    top: 0;
    width: 100%;
    /* Ajusta el ancho que desees */
    height: 100%;
    /* Ahora el 100% será SOLO el alto de la sección 1 */
    background-size: contain;
    background-repeat: no-repeat;
    pointer-events: none;
    z-index: 1;
    /* Al mismo nivel que el polvillo, detrás del contenido */
    opacity: 1;
    /* Ajusta la intensidad */

}

.side-left {
    left: 0;
    background-image: var(--texture-left);
    background-position: left center;
    mix-blend-mode: overlay;
}

.side-right {
    right: 0;
    background-image: var(--texture-right);
    background-position: right center;
    mix-blend-mode: overlay;
}




.section-collaborations {
    position: relative;
    /* Crucial para encuadrar la textura */
    padding-bottom: var(--spacing-section);
    z-index: 1;
}


.section-collaborations::before {
    content: '';
    position: absolute;
    inset: 0;
    /* Cubre el 100% del alto y ancho de la sección */

    /* Cambia por la imagen de textura que elijas para esta sección */
    background-image: var(--texture-polvillos);
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    /* MEZCLA Y OPACIDAD */
    mix-blend-mode: overlay;
    /* Puedes probar también con 'screen' o 'color-dodge' */
    opacity: 0.1;
    /* Mantiene la textura sutil para no tapar los discos */

    z-index: 1;
    /* Se coloca por detrás del contenido */
    pointer-events: none;
}


.section-title {
    font-family: var(--font-heading);
    font-size: clamp(3.5rem, 5vw, 6rem);
    letter-spacing: 2px;
    margin-bottom: 3rem;
    text-transform: uppercase;
}

.main-albums-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 4rem;
    justify-items: center;

}

.main-album-card {
    position: relative;
    width: 100%;
    max-width: 360px;
    aspect-ratio: 1 / 1;
    border-radius: 12px;
    cursor: pointer;
    /* Eliminamos el margin-top: 40px porque ya no sale el vinilo por arriba */
    display: block;
    /* Importante porque ahora es una etiqueta <a> */
    text-decoration: none;
}

.album-cover-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 12px;
    overflow: hidden;
    margin: 0;
    transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.album-cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

/* --- OVERLAYS Y TEXTOS --- */
.gradient-overlay {
    position: absolute;
    inset: 0;
    /* Degradado exacto al que pedías: transparente arriba, negro abajo */
    background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 1;
}

.see-more-text {
    position: absolute;
    bottom: 20px;
    right: 24px;
    color: #F0B3E7;
    font-family: var(--font-body);
    font-weight: 800;
    font-size: 1.3rem;
    z-index: 2;
    /* Empieza un poquito abajo e invisible */
    opacity: 0;
    transform: translateY(10px);
    transition: all 0.3s ease;
}



.pro-hover-border {
    position: absolute;
    inset: 0;
    border: 3px solid transparent;
    border-radius: 12px;
    transition: all 0.3s ease;
    pointer-events: none;
    z-index: 3;
}



/* --- ESTADOS DE HOVER (Escritorio) y SCROLL (Móvil) --- */
@media (hover: hover) {
    .main-album-card:hover .album-cover-wrapper {
        transform: translateY(-8px);
    }

    .main-album-card:hover .gradient-overlay,
    .main-album-card:hover .see-more-text {
        opacity: 1;
    }

    .main-album-card:hover .see-more-text {
        transform: translateY(0);
    }

    .main-album-card:hover .pro-hover-border {
        border-color: var(--color-accent);
        box-shadow: inset 0 0 20px var(--color-accent-glow), 0 0 20px var(--color-accent-glow);
    }
}

.main-album-card.is-active .album-cover-wrapper {
    transform: translateY(-8px);
}

.main-album-card.is-active .gradient-overlay,
.main-album-card.is-active .see-more-text {
    opacity: 1;
}

.main-album-card.is-active .see-more-text {
    transform: translateY(0);
}

.main-album-card.is-active .pro-hover-border {
    border-color: var(--color-accent);
    box-shadow: inset 0 0 20px var(--color-accent-glow), 0 0 20px var(--color-accent-glow);
}

/* --- ESTADO ACTIVE (El "Golpe" al presionar) --- */
.main-album-card:is(:active, .is-pressed) .album-cover-wrapper {
    transform: scale(0.96) translateY(-4px);
    /* Se encoge un poco */
    filter: brightness(0.6);
    /* Se oscurece toda la imagen */
    transition: all 0.1s ease;
    /* Ultra rápido */
}



/* --- NUEVA VISTA VINILO --- */

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: scale(0.95);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}






/* =========================================
   DIVIDER
========================================= */
/* .pro-divider {
    border: none;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    margin: 2rem 0;
} */



/* Contenedor del nuevo divisor de 5 líneas */
.divider {
    display: flex;
    flex-direction: column;
    width: 100vw;
    gap: 7px;

    /* Separación vertical fina entre las líneas */
    position: relative;
    z-index: 2;
    /* La máscara crea el suavizado transparente en los extremos izquierdo y derecho */
    mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
}

/* .primer_divider .linea {
    background: linear-gradient(to left, #ececec, #1D1D1B);
} 

/* Estilo base de las líneas con su degradado de gris a negro */
.linea {
    width: 100%;
    background: linear-gradient(to right, #ececec9d, #1D1D1B);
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




/* =========================================
   SECCIÓN 2: TIMELINE (COLLABORATIONS)
========================================= */


.section-collaborations {
    padding-bottom: var(--spacing-section);

}

.section-subtitle {
    font-family: var(--font-body);
    font-size: clamp(2rem, 3vw, 3rem);
    font-weight: 400;
    text-align: center;
    color: var(--color-accent);
    letter-spacing: 2px;
    margin-bottom: 4.5rem;
    padding: 3rem 0 0 0;
}

.timeline-container {
    position: relative;
    padding-left: 4px;
}

.timeline-track {
    position: absolute;
    top: 20px;
    bottom: 0;
    left: 15px;
    width: 2px;
    background: linear-gradient(180deg, var(--color-accent) 0%, rgba(196, 0, 196, 0) 100%);
    z-index: 2;
}

.timeline-row {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 3.5rem;
    position: relative;
    z-index: 2;
}

.timeline-marker {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.marker-icon {
    width: 24px;
    height: 24px;
    background-color: var(--color-bg);
    border: 2px solid var(--color-accent);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: bold;
    color: var(--color-accent);
    z-index: 5;
}

.marker-year {
    font-family: var(--font-heading);
    font-size: 1.5rem;
    color: var(--color-accent);
}

.collab-albums-scroller {
    display: flex;
    gap: 1.5rem;
    padding: 0.5rem 0 1rem 0;
    margin-left: 0.8rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
}

.collab-albums-scroller::-webkit-scrollbar {
    display: none;
}

.collab-card {
    flex: 0 0 auto;
    width: 140px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    scroll-snap-align: start;
    transition: transform 0.2s ease;
    outline: none;
    text-decoration: none;
    /* Quitamos el subrayado del enlace */
}

.collab-cover {
    width: 140px;
    height: 140px;
    object-fit: cover;
    border-radius: 4px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
    transition: box-shadow 0.2s ease, border 0.2s ease, transform 0.1s ease, filter 0.1s ease;
    border: 2px solid transparent;
}

.collab-year-label {
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.6);
    font-family: var(--font-body);
}

/* --- ESTADOS HOVER (Escritorio) --- */
@media (hover: hover) {

    .collab-card:hover,
    .collab-card:focus-visible {
        transform: translateY(-4px);
    }

    .collab-card:hover .collab-cover,
    .collab-card:focus-visible .collab-cover {
        border-color: var(--color-accent);
        box-shadow: 0 6px 15px var(--color-accent-glow);
    }
}

/* --- ESTADO ACTIVE Y PRESSED (El "Golpe" al presionar en PC y Móvil) --- */
.collab-card:is(:active, .is-pressed) .collab-cover {
    transform: scale(0.94);
    /* Se encoge un poco la portada */
    filter: brightness(0.6);
    /* Se oscurece */
    border-color: var(--color-accent);
    /* Mantiene el borde morado al tocar */
    transition: all 0.1s ease;
    /* Debe ser ultra rápido */
}



@media (max-width: 768px) {




    .side-texture {
        display: none;



    }

    .section-collaborations::before {

        /* 1. Tamaño fijo para que la textura conserve nitidez */
        background-size: 300px auto;

        /* 2. Se repite tipo mosaico a lo largo de toda la pantalla */
        background-repeat: repeat;

        background-position: top left;

    }



    .section-main-albums::before {
        /* 1. Tamaño fijo para que la textura conserve nitidez */
        background-size: 300px auto;

        /* 2. Se repite tipo mosaico a lo largo de toda la pantalla */
        background-repeat: repeat;

        background-position: top left;

    }

    .top-grain-overlay {
        background-image: var(--texture-top);
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 600px;
        /* Ajusta según qué tan abajo quieres que llegue el efecto */
        background-size: cover;
        background-position: top right;
        background-repeat: no-repeat;
        pointer-events: none;
        /* No interfiere con clics */
        z-index: 1;

        opacity: 0.5;

    }

}



/* =========================================
   RESPONSIVE DESIGN (Escritorio)
========================================= */
@media (min-width: 768px) {
    .section-subtitle {
        padding: 4.5rem 0 0 0;
        margin-bottom: 2.5rem;

    }

    .timeline-row {
        flex-direction: row;
        align-items: flex-start;
        gap: 3rem;
    }

    .timeline-marker {
        width: 100px;
        flex-shrink: 0;
    }

    /* 1. Mantenemos el scroll horizontal en colaboraciones */
    .collab-albums-scroller {
        margin-left: 0;
        /* Quitamos flex-wrap: wrap; para que NO se bajen los discos */
        /* Quitamos overflow-x: visible; para que mantenga el scroll */
    }

    /* 2. Grid de Discos Principales (Sintaxis limpia) */
    .main-albums-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    }

}
</style>