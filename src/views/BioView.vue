<script setup lang="ts">
import { ref, onMounted } from 'vue' // Agregamos onMounted
// ==========================================
// IMPORTS DE VUE (Escritorio)
// ==========================================
import fondoHero from '@/assets/Bio.Pianoparte1.webp'
import imgGraffiti from '@/assets/graffiti-ruy.webp'
import OceanRuy from '@/assets/Bio.OceanView2x.webp'
import texturaIzq from '@/assets/texture-left3x.webp'
import texturaDer from '@/assets/texture-right3x.webp'
import purpL from '@/assets/purple_grainy_effect_l.webp'
import purpR from '@/assets/purple_grainy_effect_r.webp'
/*
---------------------------------------------------
                    Movil
---------------------------------------------------
*/
import fondoHeroMobile from '@/assets/Bio.Pianoparte1Mobile.webp'
import OceanRuyMobile from '@/assets/Bio.OceanViewMobile2x.webp'


// ==========================================
// LÓGICA DE ANIMACIÓN AL SCROLL
// ==========================================
onMounted(() => {
    // Creamos el observador
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // Si el elemento entra en la pantalla...
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Opcional: dejamos de observarlo para que la animación solo ocurra una vez
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 // Se activa cuando el 15% del elemento ya es visible
    });

    // Buscamos todos los elementos a los que les pongamos la clase 'reveal'
    const hiddenElements = document.querySelectorAll('.reveal');
    hiddenElements.forEach((el) => observer.observe(el));
});





</script>

<template>
    <main class="bio-page" id="vida">

        <section class="hero-bio" :style="{
            '--bg-desktop': `url(${fondoHero})`,
            '--bg-mobile': `url(${fondoHeroMobile})`
        }">
            <div class="container">
                <h1 class="page-title reveal">BIOGRAPHY</h1>

                <div class="hero-content">
                    <div class="hero-text">
                        <h2 class="sub-title reveal delay-1">Ruy Adrián López Nussa: Master Drummer, Versatile Composer,
                            and Global
                            Performer</h2>
                        <p class="paragraph inicial reveal delay-2">
                            Ruy Adrián López Nussa is a highly acclaimed Cuban musician, celebrated internationally for
                            his
                            dynamic and versatile career as a drummer and also as a composer. Hailing from one of Cuba's
                            most distinguished musical families, he inherited a deep and sophisticated musical language
                            that
                            seamlessly blends Cuban rhythms, jazz, and classical influences.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="bio-section" :style="{
            '--texture-left': `url(${texturaIzq})`,
            '--texture-right': `url(${texturaDer})`
        }">
            <!-- REEMPLAZA EN LOS DOS SITIOS POR ESTO: -->
            <div class="divider primer_divider">
                <div class="linea linea-1"></div>
                <div class="linea linea-2"></div>
                <div class="linea linea-3"></div>
                <div class="linea linea-4"></div>
                <div class="linea linea-5"></div>
            </div>
            <div class="container">

                <div class="content-grid graffiti-block">
                    <div class="text-block">
                        <h2 class="sub-title reveal">Foundational Education in Percussion and Piano</h2>
                        <p class="paragraph reveal delay-1">
                            Lopez Nussa's comprehensive musical foundation is rooted in his academic training. He
                            pursued a
                            dual major in Percussion and Piano, an intensive study that provided him with a profound
                            understanding of both rhythmic complexity and harmonic structure.
                        </p>

                        <h2 class="sub-title reveal">Career Highlights as a Drummer and Global Performer</h2>
                        <p class="paragraph reveal delay-1">
                            As a drummer, Ruy Adrián is recognized for his technical mastery, nuanced approach, and deep
                            understanding of Afro-Cuban traditions. He has become a sought-after collaborator for some
                            of
                            the biggest names in contemporary Cuban and international music, showcasing his ability to
                            navigate
                            diverse genres. His international recognition is evidenced by his performances at the
                            world's most important jazz festivals (including major stages across Europe, USA, and
                            Asia), solidifying his reputation as a key figure in the global music community.</p>
                    </div>

                    <div class="image-block">
                        <img :src="imgGraffiti" alt="Ruy Adrian" class="graffiti-img reveal delay-2" />
                    </div>
                </div>
            </div>
        </section>

        <section class="bio-section">
            <div class="divider ">
                <div class=" linea linea-1"></div>
                <div class="linea linea-2"></div>
                <div class="linea linea-3"></div>
                <div class="linea linea-4"></div>
                <div class="linea linea-5"></div>
                <!-- REEMPLAZA EN LOS DOS SITIOS POR ESTO: -->
            </div>
            <div class="container">


                <div class="content-grid">
                    <div class="text-block">
                        <h2 class="sub-title reveal">The Composer's Voice and Film Scoring</h2>
                        <p class="paragraph reveal delay-1">
                            Beyond the drum kit, Lopez Nussa has stepped into the realm of composition. His
                            compositional
                            versatility extends to the screen, as he also creates compelling scores and compositions for
                            cinema, demonstrating his ability to adapt his unique sound and
                            emotional depth to narrative storytelling.
                        </p>
                    </div>

                    <div class="text-block awards-block">
                        <h2 class="sub-title reveal delay-1">SGAE Composition Award 2021</h2>
                        <p class="paragraph reveal delay-2">
                            A significant milestone in his compositional career was winning the 2021 SGAE Award for
                            Composition in Spain. This prestigious recognition highlighted the brilliance and
                            originality of his work. Ruy Adrián López Nussa
                            continues to captivate audiences worldwide,
                            proving his
                            versatility and talent through his powerful presence on the drums, his compositions and his
                            solid foundation as a comprehensively trained musician.
                        </p>

                        <a href="https://drive.google.com/file/d/1VG9HrD0inmlhM1MKwL1aJis0nMNi9L7N/view" target="_blank"
                            rel="noopener noreferrer" class="btn-dossier reveal delay-3">
                            Download dossier
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- === REEMPLAZA TU <picture> POR ESTO === -->
        <div class="ocean-wrapper"
            :style="{ '--texture-purpleft': `url(${purpL})`, '--texture-purpright': `url(${purpR})` }">
            <picture class="ocean-container">
                <source media="(max-width: 768px)" :srcset="OceanRuyMobile">
                <img :src="OceanRuy" alt="Ocean view">
            </picture>
        </div>

    </main>
</template>

<style scoped>
/* ==========================================================================
   8. ANIMACIONES FADE IN (REVEAL AL SCROLL)
   ========================================================================== */
/* Estado inicial oculto y desplazado hacia abajo */
.reveal {
    opacity: 0;
    transform: translateY(40px);
    /* Distancia desde la que sube */
    transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    /* Aceleración suave y elegante */
}

/* Estado final cuando entra en pantalla */
.reveal.active {
    opacity: 1;
    transform: translateY(0);
}

/* Retrasos para crear el efecto "cascada" */
.delay-1 {
    transition-delay: 0.1s;
}

.delay-2 {
    transition-delay: 0.25s;
}

.delay-3 {
    transition-delay: 0.4s;
}

/* ==========================================================================
   1. VARIABLES GLOBALES Y RESET
   ========================================================================== */
.bio-page {
    font-family: 'Roboto', sans-serif;
    color: #ffffff;
    /* Aseguramos que nada se desborde horizontalmente */
    overflow-x: clip;
    background-color: rgba(0, 0, 0, 0.5);

}

/* Creamos una clase "container" para mantener el contenido centrado y no pegado a los bordes.
   Esto es una buena práctica (como en Bootstrap o Tailwind). */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
}

/* ==========================================================================
   3.5 ESPACIADO DE SECCIONES
   ========================================================================== */
.bio-section {
    /* Agrega un generoso colchón de espacio arriba y abajo dentro de cada sección */
    padding-bottom: 3rem;
    position: relative;
}

.bio-section::before {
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
    opacity: 0.8;
}

/* ==========================================================================
   2. SECCIÓN HERO (El Piano)
   ========================================================================== */
.hero-bio {
    /* Usamos la variable inyectada en el HTML. Si falla, el negro es respaldo */

    background-image:
        linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.5)),
        var(--bg-desktop), linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent);
    background-blend-mode: multiply;
    background-size: cover;
    background-position: center right;
    background-repeat: no-repeat;

    /* Espaciado interno: mucho por arriba y abajo para darle aire */
    padding: 4rem 0 4rem 0;
    min-height: 70vh;
    /* Ocupa al menos el 70% de la altura de la pantalla */

    /* Flexbox nos ayuda a empujar el contenido hacia el centro vertical */
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.hero-text {
    /* Limitamos el ancho del texto para que no tape al Ruy del fondo */
    max-width: 600px;
}

/* ==========================================================================
   3. TIPOGRAFÍAS Y ELEMENTOS REUTILIZABLES
   ========================================================================== */
.page-title {
    font-size: 6rem;
    margin-bottom: 2rem;
    text-transform: uppercase;
}

.sub-title {
    font-size: 1.3rem;
    font-weight: 500;
    /* Un color rosado claro extraído de tu diseño para resaltar */
    color: #e2c0d8;
    margin-bottom: 1rem;
    line-height: 1.4;
}




.paragraph {
    font-size: 1.4rem;
    font-weight: 300;
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.85);
    /* Blanco ligeramente transparente para no cansar la vista */
    margin-bottom: 2.5rem;
}

.inicial {
    font-weight: 500;
}




/* Contenedor del nuevo divisor de 5 líneas */
.divider {
    display: flex;
    flex-direction: column;
    width: 100vw;
    gap: 7px;
    margin-bottom: 3rem;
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



/* ==========================================================================
   4. SISTEMA DE GRID (Dos columnas)
   ========================================================================== */
.content-grid {
    display: grid;
    /* Crea dos columnas exactamente iguales (1 fracción y 1 fracción) */
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
    /* Espacio inmenso entre las columnas para respirar */
    align-items: start;
    /* Centra los elementos verticalmente */
}

/* Imagen del Graffiti */
.image-block {
    display: flex;
    justify-content: center;
}

.graffiti-img {
    width: 100%;
    margin: 3rem 4rem;
    max-width: 600px;
    /* Para que no crezca demasiado en pantallas gigantes */
    object-fit: cover;
    /* Evita cualquier tipo de deformación si el contenedor la fuerza *
    height: auto;
    border-radius: 8px;
    /* Un pequeño borde redondeado siempre luce bien */
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    /* Sombra para darle profundidad */

}

/* Bloque de los premios y botón (Columna Derecha) */
.awards-block {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    /* Alinea el botón a la izquierda por defecto */
}

/* ==========================================================================
   5. BOTÓN DOSSIER
   ========================================================================== */
.btn-dossier {
    background-color: transparent;
    /* Sin fondo inicial */
    color: #FFD7F7;
    border: 2px solid #FFD7F7;
    padding: 12px 30px;
    border-radius: 16px;
    /* Hace los bordes en forma de píldora */
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    /* Para que el efecto hover sea suave */
    margin-top: 1rem;
    display: inline-block;
    align-self: center;
    /* Evita que salte a la izquierda en móvil */
    backdrop-filter: blur(6px);
    /* Evita destellos molestos al tocar en dispositivos táctiles */
    -webkit-tap-highlight-color: transparent;
}

/* Hover solo para computadoras */
@media (hover: hover) {
    .btn-dossier:hover {
        background-color: #FFD7F7;
        color: #330833;
    }
}

/* Estado PRESIONADO (Clic en PC o Toque en Móvil) */
.btn-dossier:active {
    background-color: #FFD7F7;
    color: #330833;
    box-shadow: inset 0 0 0 100px rgba(0, 0, 0, 0.15);
    /* Sombra interna del 15% */
    transform: scale(0.96);
    /* Efecto de hundimiento físico */
    transition: transform 0.01s ease, background-color 0.01s ease;
}

/* ==========================================================================
   6. IMAGEN DEL OCÉANO
   ========================================================================== */
/* CONTENEDOR MAESTRO */
.ocean-wrapper {
    position: relative;
    width: 100%;
    display: block;
    z-index: 4;
}

.ocean-container {
    width: 100%;
    display: block;
    /* Reducimos este z-index para que la foto no tape las texturas */
    z-index: 4;
    position: relative;
}

.ocean-container img {
    width: 100%;
    height: auto;
    display: block;
    position: relative;
}

/* --- TEXTURAS MORADAS LATERALES --- */
.ocean-wrapper::before,
.ocean-wrapper::after {
    content: '';
    position: absolute;

    /* 1. Las anclamos exactamente a la base de la foto */
    bottom: 75%;

    width: 450px;
    height: 500px;
    background-size: contain;
    background-repeat: no-repeat;
    pointer-events: none;

    /* 2. MAGIA: Las traemos completamente al FRENTE del agua */
    z-index: 0;
}

.ocean-wrapper::before {
    left: 0;
    background-image: var(--texture-purpleft);
    background-position: bottom left;
}

.ocean-wrapper::after {
    right: 0;
    background-image: var(--texture-purpright);
    background-position: bottom right;
}

/* ==========================================================================
   7. MODO MÓVIL (Responsividad)
   ========================================================================== */
/* Se activa solo cuando la pantalla mide 768px o menos (Tablets y celulares) */
@media (max-width: 768px) {



    .bio-section::before {


        /* 1. Tamaño fijo para que la textura conserve nitidez */
        background-size: cover;
        /* 2. Se repite tipo mosaico a lo largo de toda la pantalla */
        background-repeat: repeat;

        background-position: left right;
        z-index: 0;
        opacity: 0.2;
        mix-blend-mode: overlay;
    }




    .hero-bio {
        /* Magia: aquí le decimos que cambie la foto del fondo por la de móvil */
        background-image:
            /* linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.5)), */
            var(--bg-mobile), linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent);
        background-blend-mode: multiply;
        padding: 4rem 0 3rem 0;
        min-height: auto;
        /* Dejamos que el contenido mande sobre la altura */
    }



    .page-title {
        font-size: 3.5rem;
        /* Achicamos el título para que quepa */
    }

    .content-grid {
        /* Magia: Cambiamos las dos columnas por una sola columna que ocupa todo */
        grid-template-columns: 1fr;
        gap: 2rem;
    }

    /* ¡EL TRUCO! Ocultamos la imagen del graffiti en dispositivos móviles */
    .image-block {
        display: none;
    }

    .divider {
        width: 100vw;
        gap: 7px;
        margin-bottom: 3rem;
        margin-top: 0;
        /* Menos espacio en móvil */
        position: relative;
        z-index: 2;
    }

    .awards-block {
        align-items: left;
        /* En móvil, centramos el botón para que se vea mejor */
        text-align: left;
    }

    .text-block h2,
    .text-block p {
        text-align: left;
        /* Los textos en móvil suelen leerse mejor alineados a la izquierda, excepto el botón */

    }

    .btn-dossier {
        margin: 1rem auto 0 auto;
        /* Centra el botón en móvil */
        display: block;
        backdrop-filter: blur(6px);
        z-index: 10;
    }

    .paragraph {
        font-size: 1rem;
    }

}
</style>
