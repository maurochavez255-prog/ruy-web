Fragmento de código

<script setup lang="ts">
import { ref } from 'vue'

// ==========================================
// IMPORTS DE VUE (Escritorio)
// ==========================================
import fondoHero from '@/assets/Bio.Pianoparte1.png'
import imgGraffiti from '@/assets/graffiti-ruy.png'
import OceanRuy from '@/assets/Bio.OceanView2x.png'

/*
---------------------------------------------------
                    Movil
---------------------------------------------------
*/
import fondoHeroMobile from '@/assets/Bio.Pianoparte1Mobile.png'
import OceanRuyMobile from '@/assets/Bio.OceanViewMobile2x.png'

</script>

<template>
    <main class="bio-page">

        <section class="hero-bio" :style="{
            '--bg-desktop': `url(${fondoHero})`,
            '--bg-mobile': `url(${fondoHeroMobile})`
        }">
            <div class="container">
                <h1 class="page-title">BIOGRAPHY</h1>

                <div class="hero-content">
                    <div class="hero-text">
                        <h2 class="sub-title">Ruy Adrián López Nussa: Master Drummer, Versatile Composer, and Global
                            Performer</h2>
                        <p class="paragraph">
                            Ruy Adrián López Nussa is a highly acclaimed Cuban musician, celebrated internationally for
                            his
                            dynamic and versatile career as both a drummer and composer. Hailing from one of Cuba's most
                            distinguished musical families, he inherited a deep and sophisticated musical language that
                            seamlessly blends Cuban rhythms, jazz, and classical influences.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="bio-section">
            <div class="container">
                <div class="divider"></div>

                <div class="content-grid">
                    <div class="text-block">
                        <h2 class="sub-title">Foundational Education in Percussion and Piano</h2>
                        <p class="paragraph">
                            Lopez Nussa's comprehensive musical foundation is rooted in his academic training. He
                            pursued a
                            dual major in Percussion and Piano, an intensive study that provided him with a profound
                            understanding of both rhythmic complexity and harmonic structure.
                        </p>

                        <h2 class="sub-title">Career Highlights as a Drummer and Global Performer</h2>
                        <p class="paragraph">
                            As a drummer, Ruy Adrián is recognized for his technical mastery, nuanced approach, and deep
                            understanding of Afro-Cuban traditions. He has become a sought-after collaborator for some
                            of
                            the biggest names in contemporary Cuban and international music.
                        </p>
                    </div>

                    <div class="image-block">
                        <img :src="imgGraffiti" alt="Ruy Adrian" class="graffiti-img" />
                    </div>
                </div>
            </div>
        </section>

        <section class="bio-section">
            <div class="container">
                <div class="divider"></div>

                <div class="content-grid">
                    <div class="text-block">
                        <h2 class="sub-title">The Composer's Voice and Film Scoring</h2>
                        <p class="paragraph">
                            Beyond the drum kit, Lopez Nussa has stepped into the realm of composition. His
                            compositional
                            versatility extends to the screen, demonstrating his ability to adapt his unique sound and
                            emotional depth to narrative storytelling.
                        </p>
                    </div>

                    <div class="text-block awards-block">
                        <h2 class="sub-title">SGAE Composition Award 2021</h2>
                        <p class="paragraph">
                            A significant milestone in his compositional career was winning the 2021 SGAE Award for
                            Composition. Ruy Adrián López Nussa continues to captivate audiences worldwide, proving his
                            versatility and talent.
                        </p>

                        <button class="btn-dossier">Download dossier</button>
                    </div>
                </div>
            </div>
        </section>

        <picture class="ocean-container">
            <source media="(max-width: 768px)" :srcset="OceanRuyMobile">
            <img :src="OceanRuy" alt="Ocean view">
        </picture>

    </main>
</template>

<style scoped>
/* ==========================================================================
   1. VARIABLES GLOBALES Y RESET
   ========================================================================== */
.bio-page {
    font-family: 'Roboto', sans-serif;
    color: #ffffff;
    /* Aseguramos que nada se desborde horizontalmente */
    overflow-x: hidden;
}

/* Creamos una clase "container" para mantener el contenido centrado y no pegado a los bordes.
   Esto es una buena práctica (como en Bootstrap o Tailwind). */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
}

/* ==========================================================================
   2. SECCIÓN HERO (El Piano)
   ========================================================================== */
.hero-bio {
    /* Usamos la variable inyectada en el HTML. Si falla, el negro es respaldo */
    background-image: var(--bg-desktop), linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent);
    background-size: cover;
    background-position: center right;
    background-repeat: no-repeat;

    /* Espaciado interno: mucho por arriba y abajo para darle aire */
    padding: 6rem 0 4rem 0;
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
    font-size: 1.05rem;
    font-weight: 300;
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.85);
    /* Blanco ligeramente transparente para no cansar la vista */
    margin-bottom: 2.5rem;
}

.divider {
    width: 100%;
    height: 1px;
    /* Una línea blanca sutil, 20% opaca */
    background-color: rgba(255, 255, 255, 0.2);
    margin: 4rem 0;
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
    align-items: center;
    /* Centra los elementos verticalmente */
}

/* Imagen del Graffiti */
.image-block {
    display: flex;
    justify-content: center;
}

.graffiti-img {
    width: 100%;
    max-width: 450px;
    /* Para que no crezca demasiado en pantallas gigantes */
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
    color: #ffffff;
    border: 1px solid #ffffff;
    padding: 12px 30px;
    border-radius: 9999px;
    /* Hace los bordes en forma de píldora */
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    /* Para que el efecto hover sea suave */
    margin-top: 1rem;
}

/* Efecto al pasar el mouse por el botón */
.btn-dossier:hover {
    background-color: #ffffff;
    color: #000000;
}

/* ==========================================================================
   6. IMAGEN DEL OCÉANO
   ========================================================================== */
.ocean-container {
    width: 100%;
    display: block;
    /* Para que la etiqueta picture se comporte como un bloque */
}

.ocean-container img {
    width: 100%;
    height: auto;
    display: block;
    /* Elimina un pequeño margen blanco misterioso abajo de las imágenes */
}

/* ==========================================================================
   7. MODO MÓVIL (Responsividad)
   ========================================================================== */
/* Se activa solo cuando la pantalla mide 768px o menos (Tablets y celulares) */
@media (max-width: 768px) {

    .hero-bio {
        /* Magia: aquí le decimos que cambie la foto del fondo por la de móvil */
        background-image: var(--bg-mobile);
        padding: 4rem 0 3rem 0;
        min-height: auto;
        /* Dejamos que el contenido mande sobre la altura */
    }

    .page-title {
        font-size: 3rem;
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
        margin: 3rem 0;
        /* Menos espacio en móvil */
    }

    .awards-block {
        align-items: center;
        /* En móvil, centramos el botón para que se vea mejor */
        text-align: center;
    }

    .text-block h2,
    .text-block p {
        text-align: left;
        /* Los textos en móvil suelen leerse mejor alineados a la izquierda, excepto el botón */
    }
}
</style>
