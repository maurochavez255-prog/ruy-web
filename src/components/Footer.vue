<script setup lang="ts">
// Importamos los assets usando alias limpios
import iconIg from '@/assets/IconEnabled_IG.svg'
import iconIn from '@/assets/IconEnabled_Lin.svg'
import iconFb from '@/assets/IconEnabled_Face.svg'
import iconEmail from '@/assets/gmail.svg'
import footerPattern from '@/assets/footer-pattern.png'
</script>

<template>
    <footer class="site-footer">
        <div class="footer-container">

            <div class="footer-column">
                <h2 class="footer-heading">FOLLOW</h2>
                <div class="social-icons">
                    <a href="#" class="social-btn">
                        <img :src="iconIg" alt="Instagram" class="social-icon" />
                    </a>
                    <a href="#" class="social-btn">
                        <img :src="iconIn" alt="LinkedIn" class="social-icon modificar_grosor" />
                    </a>
                    <a href="#" class="social-btn">
                        <img :src="iconFb" alt="Facebook" class="social-icon modificar_grosor" />
                    </a>
                </div>
            </div>

            <div class="footer-column contact-column">
                <h2 class="footer-heading">CONTACT</h2>
                <div class="email-pill">
                    <img :src="iconEmail" alt="Email" class="email-icon" />
                    <a href="mailto:ruydosonussa@gmail.com" class="email-text">ruydosonussa@gmail.com</a>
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
    background-image: url('@/assets/footer.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    color: #ffffff;
    position: relative;
    overflow: hidden;
    font-family: 'Roboto', sans-serif;
    margin-top: auto;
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

.contact-column {
    /* ESTO CREA EL ESPACIO QUE NECESITAS A LA IZQUIERDA */
    /* Empuja el contenido hacia la derecha, separándolo */
    padding-left: 5rem;
    /* Ajusta este valor (3rem) si necesitas más o menos espacio */
}

.footer-heading {
    /* Forzamos el uso de la tipografía Condensed */
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 5rem;
    font-weight: 600;
    /* Super negrita (Black) para que tenga la fuerza de Figma */
    text-transform: uppercase;
    letter-spacing: 0.8px;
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

.social-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 80px;
    /* Tamaño del círculo */
    height: 80px;
    background-color: #FF74FB;
    /* El magenta fucsia exacto de tus capturas */
    border-radius: 50%;
    /* Esto hace el botón un círculo perfecto */
    transition: transform 0.2s ease;

    .modificar_grosor {
        width: 51px;
        height: 51px;

    }

}

.social-btn:hover {
    transform: scale(1.1);
    /* Efecto pop sutil al pasar el mouse */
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
    gap: 1.5rem;
    background-color: rgba(255, 255, 255, 0.12);
    /* El fondo grisáceo translúcido */
    padding: 1.5rem 1.5rem;
    border-radius: 6px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    width: 100vw;

}

.email-icon {
    width: 60x;
    height: auto;
}

.email-text {
    color: #ffffff;
    text-decoration: none;
    font-size: 2rem;
    font-weight: 350;
}

.email-text:hover {
    text-decoration: underline;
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

/* ==========================================
   RESPONSIVE MÓVIL (Max 768px)
   ========================================== */
@media (max-width: 768px) {
    .footer-container {
        flex-direction: column;
        gap: 3.5rem;
        padding: 4rem 1.5rem;
    }

    .footer-heading {
        font-size: 2.8rem;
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

    footer .contact-column {
        padding: 0;
    }
}
</style>