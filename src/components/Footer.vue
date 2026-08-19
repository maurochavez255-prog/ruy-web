<script setup lang="ts">
// Importamos los assets usando alias limpios
import iconIg from '@/assets/IconEnabled_IG.svg'
import iconIn from '@/assets/IconEnabled_Lin.svg'
import iconFb from '@/assets/IconEnabled_Face.svg'
// NUEVOS: Tus iconos con relleno (Asegúrate de poner los nombres correctos de tus archivos)
import iconIgFilled from '@/assets/IconPressed_IG.svg'
import iconInFilled from '@/assets/IconPressed_Link.svg'
import iconFbFilled from '@/assets/IconPressed_Face.svg'




import iconEmail from '@/assets/gmail.svg'
import footerPattern from '@/assets/footer-pattern.png'
import purpL from '@/assets/purple_grainy_effect_l.webp'
import purpR from '@/assets/purple_grainy_effect_r.webp'
import { useRoute } from 'vue-router'
// Inicializamos la ruta para saber en qué página estamos
const route = useRoute()
// rectángulo morado del footer
import planoMorado from '@/assets/Apoyatura_footer@2x.png'

/*Haciendo la Lógica del correo Gmail*/

const emailAddress = 'ruydosonussa@gmail.com'

const handleEmailClick = (event: MouseEvent) => {
    // Detectamos si es un dispositivo móvil o tablet (por pantalla o por sistema)
    const isMobileOrTablet = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 1024

    // Si estamos en Escritorio, cancelamos el mailto predeterminado y abrimos Gmail Web
    if (!isMobileOrTablet) {
        event.preventDefault()
        window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`,
            '_blank',
            'noopener,noreferrer'
        )
    }
    // Si es Móvil/Tablet, NO cancelamos el evento y deja que el navegador abra la App de correo nativa
}

/* === NUEVO: Lógica para el retardo en botones de Redes Sociales === */
const handleSocialClick = (e: MouseEvent, url: string) => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    // Si estamos en móvil/pantalla táctil, interceptamos el clic
    if (isTouchDevice) {
        e.preventDefault();

        // Esperamos 150ms para que se vea la animación CSS de :active
        setTimeout(() => {
            window.open(url, '_blank', 'noopener,noreferrer');
        }, 150);
    }
    // Si es escritorio, el comportamiento nativo del <a> seguirá su curso sin problemas
}



</script>

<template>
    <footer class="site-footer" :class="{ 'is-bio-page': route.name === 'BIO' }"
        :style="{ '--texture-purpleft': `url(${purpL})`, '--texture-purpright': `url(${purpR})` }">
        <img :src="planoMorado" alt="" class="planoMorado" />
        <div class="footer-container">


            <div class="footer-column">
                <h2 class="footer-heading">FOLLOW</h2>
                <div class="social-icons">
                    <a href="https://www.instagram.com/ruydosonussa?igsh=MXRxMHpreDFrcHVtMQ%3D%3D" target="_blank"
                        rel="noopener noreferrer" class="social-btn"
                        @click="(e) => handleSocialClick(e, 'https://www.instagram.com/ruydosonussa?igsh=MXRxMHpreDFrcHVtMQ%3D%3D')">
                        <img :src="iconIg" alt="Instagram" class="social-icon icon-outline" />
                        <img :src="iconIgFilled" alt="Instagram" class="social-icon icon-filled" />
                    </a>
                    <a href="https://www.linkedin.com/in/ruy-adrian-lopez-nussa-891a36a5?originalSubdomain=fr"
                        target="_blank" class="social-btn" rel="noopener noreferrer"
                        @click="(e) => handleSocialClick(e, 'https://www.linkedin.com/in/ruy-adrian-lopez-nussa-891a36a5?originalSubdomain=fr')">
                        <img :src="iconIn" alt="LinkedIn" class="social-icon modificar_grosor icon-outline" />
                        <img :src="iconInFilled" alt="LinkedIn" class="social-icon modificar_grosor icon-filled" />
                    </a>
                    <a href="https://www.facebook.com/ruydosonussa?rdid=2iKIp75UMhava2FF&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17ngtRKKRg%2F"
                        target="_blank" rel="noopener noreferrer" class="social-btn ">
                        <img :src="iconFb" alt="Facebook" class="social-icon icon-outline modificar_grosor"
                            @click="(e) => handleSocialClick(e, 'https://www.facebook.com/ruydosonussa?rdid=2iKIp75UMhava2FF&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17ngtRKKRg%2F')" />
                        <img :src="iconFbFilled" alt="Facebook" class="social-icon modificar_grosor icon-filled" />
                    </a>
                </div>
            </div>

            <div class="footer-column contact-column">
                <h2 class="footer-heading">CONTACT</h2>
                <div class="email-pill">

                    <a :href="`mailto:${emailAddress}`" @click="handleEmailClick" class="email-link">

                        <img :src="iconEmail" alt="Email" class="email-icon" />
                        <span class="email-text">ruydosonussa@gmail.com</span>
                    </a>
                </div>
            </div>
        </div>

        <img :src="footerPattern" alt="" class="footer-pattern" />

        <div class="footer-bottom ">
            <p>© 2026 Ruy López-Nussa. All rights reserved.</p>
            <p class="designer-credit">Designed by m@u</p>
        </div>
    </footer>
</template>


<style scoped>
/* ==========================================
   ESTILOS GENERALES DEL FOOTER
   ========================================== */


.site-footer {
    width: 100%;
    /* Tu imagen de fondo de ruido gris que se repite y cubre todo */
    background-image: url('@/assets/footer.webp');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    color: #ffffff;
    position: relative;
    /* overflow: hidden; */
    font-family: 'Roboto', sans-serif;
    margin-top: auto;
}

/* =========================================
   TEXTURAS MORADAS LATERALES (Globales)
========================================= */
.site-footer::before,
.site-footer::after {
    content: '';
    position: absolute;

    /* El truco: bottom: 100% hace que se sienten justo encima del borde del footer */
    bottom: 100%;

    width: 300px;
    /* Ajusta al tamaño de tu imagen */
    height: 400px;
    /* Ajusta al tamaño de tu imagen */
    background-size: contain;
    background-repeat: no-repeat;

    /* Permite que los usuarios puedan hacer clic en los enlaces de la pág a través de la textura */
    pointer-events: none;

    /* Las texturas quedarán visualmente por encima del fondo de las páginas */
    z-index: 0;

    /* Opcional: para que el morado se vea genial con el fondo oscuro */

    overflow: visible;
}

/* Lado Izquierdo */
.site-footer::before {
    left: 0;
    background-image: var(--texture-purpleft);
    background-position: bottom left;
    /* Ancla la imagen abajo a la izq */
}

/* Lado Derecho */
.site-footer::after {
    right: 0;
    background-image: var(--texture-purpright);
    background-position: bottom right;
    /* Ancla la imagen abajo a la der */
}

/* =========================================
   EXCEPCIÓN PARA LA PÁGINA DE BIO
========================================= */
/* Cuando el footer tiene la clase .is-bio-page, subimos las texturas un poco más */
.site-footer.is-bio-page::before,
.site-footer.is-bio-page::after {
    /* Al usar transform, mantenemos el punto de anclaje intacto pero las desplazamos */
    display: none;
}

/* Opcional: También puedes bajarlas un poco en general si quieres que se metan DENTRO del footer */
/* Para hacer eso, usa transform: translateY(50px); en las reglas globales */



.planoMorado {
    position: absolute;
    position: absolute;
    /* Esto lo empuja para que se siente justo en el techo del footer */
    bottom: 98%;
    left: 0;

    /* Hacemos que ocupe todo el ancho de la pantalla */
    width: 100%;
    height: 20px;

    /* Un z-index alto para asegurarnos de que no quede oculto detrás de nada */
    z-index: 0;

    /* Evitamos que bloquee clics accidentales si es un poco grueso */
    pointer-events: none;

    /* Quita cualquier espacio fantasma debajo de la imagen */
    display: block;
    mix-blend-mode: lighten;
    opacity: 90%;

}

.footer-container {
    display: flex;
    justify-content: flex-start;
    /* Alinea las columnas a la izquierda */
    gap: 14rem;
    /* Distancia calibrada y fija para que no se dispersen en pantallas grandes */
    max-width: 1100px;
    margin: 0 auto;
    padding: 2rem 1rem 2rem 1rem;
    position: relative;
    z-index: 1;
    /* Por encima del patrón magenta */
}

/* ==========================================
   COLUMNAS Y TEXTOS
   ========================================== */
.footer-column {
    display: flex;
    flex-direction: column;
    gap: 0;
    z-index: 1;
    /* Asegura que el contenido esté por encima del patrón */
}


.footer-heading {
    /* Forzamos el uso de la tipografía Condensed */
    font-family: 'BebasNeue', sans-serif;
    font-size: 4rem;
    font-weight: 600;
    /* Super negrita (Black) para que tenga la fuerza de Figma */
    text-transform: uppercase;
    letter-spacing: 1px;
    margin: 0;
    z-index: 1;
}

/* ==========================================
   REDES SOCIALES Y BOTONES REDONDOS MAGENTA
   ========================================== */
.social-icons {
    display: flex;
    gap: 2.5rem;
    padding-top: 1rem;
}

/* Base para ambos iconos */
.social-icon {
    position: absolute;
    width: 42px;
    height: 42px;
    transition: opacity 0.3s ease;
    /* Transición suave de 0.3 segundos */
}

/* Estado por defecto: se ve la línea, el relleno es invisible */
.icon-outline {
    opacity: 1;
}

.icon-filled {
    opacity: 0;
}

.social-btn {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 70px;
    /* Tamaño del círculo */
    height: 70px;
    background-color: #FF74FB;
    /* El magenta fucsia exacto de tus capturas */
    border-radius: 50%;
    /* Esto hace el botón un círculo perfecto */
    transition: transform 0.2s ease;

    .modificar_grosor {
        width: 48px;
        height: 48px;

    }

}

.social-btn:hover {
    transform: scale(1.1);
    /* Efecto pop sutil al pasar el mouse */
}

/* === NUEVO: Estado de presionado para móviles y clics === */
.social-btn:active {
    transform: scale(0.95);
    /* El botón se "hunde" ligeramente al presionarlo */
    background-color: #d15fcb;
    /* Opcional: Oscurece un poco el magenta para dar feedback visual */
    transition: transform 0.1s ease, background-color 0.1s ease;
    /* Transición más rápida para que la respuesta sea inmediata */
}

/* ==========================================
   INTERACCIÓN DE ICONOS: HOVER Y PRESSED
   ========================================== */

/* 1. Comportamiento general al PRESIONAR (Funciona en móviles y escritorio) */
.social-btn:active .icon-outline {
    opacity: 0;
}

.social-btn:active .icon-filled {
    opacity: 1;
}


.social-icon {
    width: 42px;
    /* Tamaño del icono dentro del círculo */
    height: 42px;
    stroke-width: 2px;
}

/* ==========================================
   BOTÓN PILL DE CORREO
   ========================================== */
.email-pill {
    display: flex;
    align-items: center;

    background-color: rgba(255, 255, 255, 0.12);
    /* El fondo grisáceo translúcido */
    padding: 1.5rem 1.5rem;
    border-radius: 6px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    width: 100vw;

}

/* Enlace interno (Icono + Texto) */
.email-link {
    display: inline-flex;
    align-items: center;
    gap: 1.5rem;
    text-decoration: none;
    color: inherit;
    cursor: pointer;
}


.email-icon {
    width: 50px;
    height: auto;
    transition: filter 0.02s ease;
}

.email-text {
    color: #ffffff;
    text-decoration: none;
    font-size: 2rem;
    font-weight: 350;
}

.email-link:hover .email-text {
    text-decoration: underline;

}

.email-link:hover .email-icon {
    /* Filtro magenta fucsia exacto */
    filter: brightness(0) saturate(100%) invert(83%) sepia(18%) saturate(1449%) hue-rotate(266deg) brightness(99%) contrast(92%);
}

.email-pill:has(.email-text:hover) .email-icon {
    /* Filtro que convierte el SVG al color magenta/rosado exacto #FF74FB */
    filter: brightness(0) saturate(100%) invert(83%) sepia(18%) saturate(1449%) hue-rotate(266deg) brightness(99%) contrast(92%);
}

/* ==========================================
   PATRÓN MAGENTA DE FONDO (Figma Match)
   ========================================== */
.footer-pattern {
    position: absolute;
    right: 0;
    /* Pegado completamente al borde derecho de la pantalla */
    top: 20px;
    /* Alineado arriba */

    /* LE PONEMOS UN TAMAÑO FIJO EN PÍXELES PARA QUE NO SEA GIGANTE. */
    /* Ajusta este valor (120px) según tu diseño exacto en Figma */
    height: 180px;
    width: auto;
    /* Mantiene su proporción original */

    /* Asegura que la imagen no se distorsione */
    object-fit: contain;

    /*  z-index: 2;
    Se queda de fondo */
    pointer-events: none;
    /* No estorba clics */
    opacity: 80%;
}

/* ==========================================
   BARRA DE COPYRIGHT INFERIOR
   ========================================== */
.footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 2rem;
    background-color: rgba(0, 0, 0, 0.4);
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    font-size: 0.85rem;
    font-family: 'Roboto', sans-serif;
    font-weight: 300;
    color: rgba(255, 255, 255, 0.6);
    position: relative;
    z-index: 3;
}

.footer-bottom p:first-child {
    font-family: 'Roboto', sans-serif;
    font-size: 1rem;
    color: #ffffff;
    font-weight: 600;
    /* 700 es el valor numérico para "Bold" */
}

/* 
   USAMOS MEDIA HOVER PARA QUE SOLO PASE EN ESCRITORIO.
   Esto evita que en móviles el icono se quede "relleno" al tocarlo.
*/
@media (hover: hover) {

    /* Al hacer hover en el botón, ocultamos la línea y mostramos el relleno */
    .social-btn:hover .icon-outline {
        opacity: 0;
    }

    .social-btn:hover .icon-filled {
        opacity: 1;
    }
}





@media (max-width: 1024px) and (min-width: 769px) {

    .footer-container {
        gap: 4rem;

    }

    .email-text {
        font-size: 1.5rem;
    }




}





/* ==========================================
   RESPONSIVE MÓVIL (Max 768px)
   ========================================== */
@media (max-width: 768px) {

    .site-footer::before,
    .site-footer::after {
        display: none;
    }

    .planoMorado {
        position: absolute;
        left: 0;
        top: -14px;
        z-index: 0;
        opacity: 80%;


    }


    .footer-container {
        flex-direction: column;
        gap: 3.5rem;
        padding: 4rem 1.5rem;
    }



    .social-btn {
        width: 60px;
        /* Tamaño del círculo */
        height: 60px;


        .modificar_grosor {
            width: 38px;
            height: 38px;

        }
    }

    .social-icon {
        width: 32px;
        /* Tamaño del icono dentro del círculo */
        height: 32px;
    }





    .email-text {
        color: #ffffff;
        text-decoration: none;
        font-size: 1.5rem;
        font-weight: 350;
    }

    .email-pill {
        gap: 1rem;
        padding: 1.5rem 0.5rem;
    }

    .email-icon {
        width: 40px;
        height: auto;
    }

    .footer-heading {
        font-family: 'BebasNeue';
        font-weight: 700;
    }

    .footer-pattern {
        height: 140px;
        top: auto;
        bottom: 12rem;
    }

    .footer-bottom {
        flex-direction: column;
        gap: 0.5rem;
        text-align: center;
    }

    footer.contact-column {
        padding: 0;
    }
}
</style>