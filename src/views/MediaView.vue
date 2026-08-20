<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import WaveSurfer from 'wavesurfer.js'
import MovieCard from '@/components/Moviecard.vue' // Importamos tu nuevo componente

// IMPORTS DE IMÁGENES
import ruyTheater from '@/assets/Compositions_and_films_bg.webp'
// Ya no necesitamos soundwaveImg porque WaveSurfer lo dibujará
import texturaIzq from '@/assets/texture-left3x.webp'
import texturaDer from '@/assets/texture-right3x.webp'
import poster1 from '@/assets/poster-borrowed.webp'
import poster2 from '@/assets/poster-balsero.webp'
import poster3 from '@/assets/poster-train.webp'
import poster4 from '@/assets/poster-fabula.webp'
import poster5 from '@/assets/poster-molinos.webp'



import { useRoute } from 'vue-router'

const route = useRoute()

onMounted(() => {
    // Si la ruta viene con un '#' (como #filmes)
    if (route.hash) {
        // Esperamos un milisegundo a que cargue la vista y hacemos scroll suave
        setTimeout(() => {
            const elemento = document.querySelector(route.hash)
            if (elemento) {
                elemento.scrollIntoView({ behavior: 'smooth' })
            }
        }, 100)
    }
})






// ==========================================
// LÓGICA DEL REPRODUCTOR DE AUDIO
// ==========================================
// 1. Definimos una estructura clara de cómo es un Track
interface Track {
    id: number;
    title: string;
    duration: string;
    file: string;
}

const playlist: Track[] = [
    // Asegúrate de poner la ruta correcta a tus audios en la carpeta public o assets
    { id: 1, title: 'ALMANAQUE', duration: '0:24', file: '/audios/ANIMADOS.mp3' },
    { id: 2, title: 'CLÁSICO', duration: '0:32', file: '/audios/clasico.mp3' },
    { id: 3, title: 'HOPE', duration: '1:04', file: '/audios/hope.mp3' },
    { id: 4, title: 'IDEA 6', duration: '1:24', file: '/audios/IDEA 6.mp3' },
    // { id: 6, title: 'MISTERY EDIT', director: '01:24', file: '/audios/MISTERY EDIT.mov' },
    { id: 5, title: 'MISTERY', duration: '03:40', file: '/audios/MISTERY.mp3' },
    { id: 6, title: 'PROYECTO MAE', duration: '0:55', file: '/audios/Proyecto Mae.mp3' },
    { id: 7, title: 'PROYECTO', duration: '2:12', file: '/audios/Proyecto.mp3' },
    { id: 8, title: 'TANGO FEROZ', duration: '03:08', file: '/audios/TANGO FEROZ.mp3' },
    { id: 9, title: 'PIANO VIEJO', duration: '01:48', file: '/audios/Tema Piano Viejo.mp3' },
    { id: 10, title: 'TEMA PELI', duration: '02:04', file: '/audios/Tema Posible peli.mp3' },
    { id: 11, title: 'YUKA COMO VA', duration: '01:51', file: '/audios/YUKA COMO VA.mp3' }
]

const trackActual = ref<Track>(playlist[0] as Track) // Empezamos con el primer track por defecto
const reproductorContenedor = ref<HTMLElement | null>(null)
const isPlaying = ref(false)
let wavesurfer: any = null

// NUEVA VARIABLE: Para guardar el tiempo transcurrido
const currentTime = ref('00:00')

// NUEVA FUNCIÓN: Para formatear los segundos a MM:SS
const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60)
    const sec = Math.floor(seconds % 60)
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
}

onMounted(() => {
    // Inicializamos el reproductor
    if (reproductorContenedor.value) {
        wavesurfer = WaveSurfer.create({
            container: reproductorContenedor.value,
            waveColor: 'rgba(0, 0, 0, 0.3)', // Color de la onda sin reproducir (gris oscurito)
            progressColor: '#a65b9e', // Morado para la parte ya reproducida
            cursorColor: 'transparent',
            barWidth: 2,
            height: 40,
            url: trackActual.value.file
        })

        // Escuchamos eventos para cambiar el ícono de play/pause
        wavesurfer.on('play', () => isPlaying.value = true)
        wavesurfer.on('pause', () => isPlaying.value = false)
        wavesurfer.on('finish', () => isPlaying.value = false)

        // EVENTOS PARA EL TEMPORIZADOR: Actualizan el tiempo mientras suena o al hacer clic en la onda
        wavesurfer.on('audioprocess', (time: number) => {
            currentTime.value = formatTime(time)
        })
        wavesurfer.on('timeupdate', (time: number) => { // Soporte para versiones nuevas de wavesurfer
            currentTime.value = formatTime(time)
        })
        wavesurfer.on('seek', () => {
            currentTime.value = formatTime(wavesurfer.getCurrentTime())
        })
        wavesurfer.on('ready', () => {
            currentTime.value = '00:00' // Resetea el reloj al cambiar de canción
        })
    }
})




// Es vital destruir la instancia al salir de la página para que el audio no siga sonando en el fondo
onBeforeUnmount(() => {
    if (wavesurfer) wavesurfer.destroy()
})

const togglePlay = () => {
    if (wavesurfer) wavesurfer.playPause()
}

const cambiarTrack = (track: any) => {
    if (trackActual.value.id === track.id) return // Si ya está sonando esa, no hace nada

    trackActual.value = track
    wavesurfer.load(track.file) // Carga el nuevo archivo
    wavesurfer.once('ready', () => {
        wavesurfer.play() // Empieza a reproducir automáticamente
    })
}

// ==========================================
// LÓGICA DE LAS PELÍCULAS
// ==========================================
const movies = [
    { id: 1, title: 'Borrowed', poster: poster1, url: 'https://www.youtube.com/watch?si=WgOGE3p3BxfZ5zmf&v=Wt2gaVmu0eQ&feature=youtu.be' },
    { id: 2, title: 'El Último Balsero', poster: poster2, url: 'https://www.youtube.com/watch?v=FU3WPtBBXkA' },
    { id: 3, title: 'Train in the Northern', poster: poster3, url: 'https://www.youtube.com/watch?v=SgyuzLmPJu0' },
    { id: 4, title: 'Fábula', poster: poster4, url: 'https://www.youtube.com/watch?v=5KKK2Mbejgc' },
    { id: 5, title: 'Molinos', poster: poster5, url: 'https://www.youtube.com/watch?v=FCUSLVebt7I' }
]
</script>

<template>
    <main class="media-page">

        <section class="primera-parte" :style="{ backgroundImage: `url(${ruyTheater})` }">
            <div class="container">
                <h1 class="page-title">COMPOSITION FOR<br>FILMS AND MEDIA</h1>

                <div class="frame-55">

                    <div class="tracklist-card">
                        <div class="track-header">

                            <button @click="togglePlay" class="btn-play"
                                :aria-label="isPlaying ? 'Pausar' : 'Reproducir'">
                                <svg v-if="isPlaying" class="pause-icon" width="16" height="16" viewBox="0 0 24 24"
                                    fill="currentColor">
                                    <rect x="6" y="4" width="4" height="16" rx="2" />
                                    <rect x="14" y="4" width="4" height="16" rx="2" />
                                </svg>
                                <svg v-else class="play-icon" width="16" height="16" viewBox="0 0 24 24"
                                    fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </button>

                            <div class="waveform-wrapper">
                                <div ref="reproductorContenedor" class="waveform-container"></div>
                                <div class="time-indicator">{{ currentTime }}</div>
                            </div>
                        </div>

                        <ul class="track-list">
                            <li v-for="track in playlist" :key="track.id" @click="cambiarTrack(track)"
                                class="track-item" :class="{ 'active': trackActual.id === track.id }">
                                <span class="track-name">{{ track.title }}</span>
                                <span class="track-duration">{{ track.duration }}</span>
                            </li>
                        </ul>
                    </div>



                </div>
            </div>
        </section>

        <section id="filmes" class="segunda-parte" :style="{
            '--texture-left': `url(${texturaIzq})`,
            '--texture-right': `url(${texturaDer})`
        }">
            <div class="textura-morada-glow"></div>

            <div class="container frame-54">
                <h2 class="section-title">FILMS WITH RUY SOUNDTRACK</h2>

                <div class="cjto-cards">
                    <MovieCard v-for="movie in movies" :key="movie.id" :title="movie.title" :poster="movie.poster"
                        :youtubeUrl="movie.url" />
                </div>
            </div>
        </section>

    </main>
</template>

<style scoped>
/* Las variables globales y de estructura se mantienen igual */
.media-page {

    color: #fff;

}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    position: relative;
    z-index: 2;
}

.primera-parte {
    background-size: cover;
    background-position: center;
    padding: 6rem 0 6rem 0;
}

.page-title {
    font-size: clamp(2.7rem, 5vw, 5.5rem);
    line-height: 1.1;
    margin-bottom: 3rem;
    text-transform: uppercase;
}

.frame-55 {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 4rem;
    align-items: center;
}

.tracklist-card {
    background-color: #d1c7d0;
    border-radius: 12px;
    padding: 2rem;
    color: #000;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
    min-width: 340px;

}

.track-header {
    display: flex;
    align-items: top;
    gap: 1rem;
    margin-bottom: 2rem;
}

.btn-play {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    /* Evita que el botón se aplaste */
    border-radius: 50%;
    background-color: transparent;
    border: 2px solid #a65b9e;
    color: #a65b9e;
    padding: 0;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
}

.btn-play .play-icon {
    width: 1.3rem;
    height: 1.3rem;
    display: block;
}

.btn-play:hover {
    background-color: #a65b9e;
    color: #fff;
}

.pause-icon {
    width: 1.3rem;
    height: 1.3rem;
    line-height: 4;
    display: flex;
    align-items: center;
    justify-content: center;
}

.waveform-wrapper {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    /* Coloca la onda arriba y el reloj abajo */
    gap: 0.5rem;
    /* Pequeña separación entre la onda y los números */
}

.time-indicator {
    align-self: flex-end;
    /* Alinea los números a la derecha */
    font-size: 0.75rem;
    font-weight: 500;
    color: #202020;
    font-variant-numeric: tabular-nums;
    margin-right: 0.3rem;
    /* Evita que el texto tiemble al cambiar los segundos */

}

.track-duration {
    font-weight: 400;
    color: #555;
    font-size: 0.8rem;
}

.waveform-container {
    width: 100%;
    height: 40px;
}

.track-list {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.track-item {
    display: flex;
    justify-content: space-between;
    font-size: 0.85rem;
    font-weight: 600;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    padding-bottom: 0.5rem;
    cursor: pointer;
    transition: color 0.3s ease;
}

/* Efecto hover y clase activa para la pista seleccionada */
.track-item:hover {
    color: #a65b9e;
}

.track-item.active {
    color: #a65b9e;
    border-bottom: 2px solid #a65b9e;
}




/* \\ESTILOS DE LA SEGUNDA PARTE\\ */

.segunda-parte {
    background: linear-gradient(to bottom, #d9d9d9 0%, #696967 43%, #1D1D1B 100%);

    position: relative;
    background-size: cover;
    background-position: center;
    padding: 5rem 0 8rem 0;
}

.segunda-parte::before {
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
    opacity: 1;
    pointer-events: none;
    z-index: 0;
    mix-blend-mode: overlay;
}

.frame-54 {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.section-title {
    font-size: 2.5rem;
    color: #330833;
    font-weight: 400;
    margin-bottom: 4.5rem;
    text-transform: uppercase;
    letter-spacing: 2px;
    text-align: center;
}

.cjto-cards {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 3rem;
    max-width: 1000px;
}


@media (max-width: 768px) {
    .section-title {
        font-size: 2rem;
        color: #330833;
        font-weight: 400;
        margin-bottom: 2.5rem;
        text-transform: uppercase;
        letter-spacing: 2px;
        text-align: center;
    }



    .segunda-parte {
        padding: 3.5rem 0 5rem 0
    }

    .segunda-parte::before {
        /* 1. Tamaño fijo para que la textura conserve nitidez */
        background-size: auto;
        /* 2. Se repite tipo mosaico a lo largo de toda la pantalla */
        background-repeat: repeat;

        background-position: left right;
        z-index: 0;
        opacity: 0.2;
        mix-blend-mode: overlay;
    }
}
</style>