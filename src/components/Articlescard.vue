<script setup lang="ts">
import { ref } from 'vue'
const props = defineProps<{
    article: {
        url: string
        image: string
        title: string
        media: string
        date: string
        description: string
    }
}>()
const isPressed = ref(false)

const handleClick = (e: MouseEvent) => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    if (isTouchDevice) {
        e.preventDefault(); // Detiene la apertura instantánea en móvil
        isPressed.value = true; // Activa el estado 'is-pressed' visualmente

        // Espera 150ms para mostrar el feedback visual antes de abrir el enlace
        setTimeout(() => {
            window.open(props.article.url, '_blank');
            isPressed.value = false;
        }, 150);
    }
}

</script>



<template>
    <!-- Usamos article.url y envolvemos toda la card -->
    <a :href="article.url" target="_blank" rel="noopener noreferrer" class="card-link"
        :class="{ 'is-pressed': isPressed }" @click="handleClick">

        <section class="article-card">
            <!-- Concatenamos la ruta de la foto con el dato del objeto -->
            <div class="image-container">
                <img :src="'/photos/' + article.image" :alt="article.title" class="article-image" />
                <div class="hover-overlay">
                    <img src="../assets/link.svg" alt="Link" class="link-icon" />
                </div>
            </div>



            <div class="articles-card-content">
                <!-- Mostramos el título de la noticia -->
                <h4 class="article-title"> {{ article.title }}</h4>

                <p class="article-meta">
                    <b>{{ article.media }}</b> - {{ article.date }}
                </p>
                <p class="article-description">{{ article.description }}</p>


            </div>
        </section>

    </a>
</template>

<style>
/* ==========================================
   Estilos cruciales para que el enlace funcione bien
   ========================================== */
.card-link {
    text-decoration: none;
    /* Quita la línea de subrayado del enlace */
    color: inherit;
    /* Mantiene el color original de tus textos */
    display: block;
    /* Hace que el área clickeable ocupe toda la tarjeta */

}

/* Efecto al pasar el mouse por la noticia */
.card-link:hover {
    transform: translateY(-5px);
    /* Eleva la tarjeta ligeramente */
}

/* ==========================================
   ESTADO NORMAL DE LA TARJETA
   ========================================== */


.article-card {
    /* Aquí van los estilos que ya le tenías a tu card (fondos, bordes redondeados, etc) */
    background: white;
    border-radius: 12px;
    overflow: hidden;
    height: 430px;
    /* AQUÍ ESTÁ LA MAGIA DE LA ALTURA */

    display: flex;
    flex-direction: column;
    /* Apila la imagen arriba y el texto abajo */
    /* Centralizamos todas las animaciones de la tarjeta aquí */
    transition: all 0.3s ease;
}

/* ==========================================
   CONTENEDOR DE LA IMAGEN Y LA PRESILLA
   ========================================== */
.image-container {
    position: relative;
    /* Clave para poder superponer la presilla */
    width: 100%;
    height: 200px;
    overflow: hidden;
    /* Evita que el zoom de la imagen se salga de los bordes */
}



.article-image {
    width: 100%;

    height: 100%;
    /* Fija la altura de la imagen para que todas sean iguales */
    object-fit: cover;
    /* Evita que la foto se deforme o estire */
    display: block;
    transition: transform 0.4s ease;
    /* Transición suave para el zoom */
}

/* La capa transparente con el color rosa que envuelve el ícono */
.hover-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(240, 179, 231, 0.4);
    /* Tu color rosa #F0B3E7 transparente */
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 0;
    /* Oculto por defecto */
    transition: all 0.3s ease;
}

.link-icon {
    width: 45px;
    /* Ajusta según el tamaño de tu presilla */
    height: 45px;
    opacity: 0;
    transform: translateY(20px);
    /* Empieza un poco más abajo */
    transition: all 0.3s ease;
}

/* ==========================================
   ESTADO 1: HOVER (¡SOLO PARA PC CON RATÓN!)
   ========================================== */
@media (hover: hover) {
    .card-link:hover .article-card {
        transform: translateY(-8px);
        box-shadow: 0 15px 30px rgba(240, 179, 231, 0.25);
        /* Sombra rosa suave */
    }

    .card-link:hover .article-image {
        transform: scale(1.08);
    }

    /* Aparece el overlay color rosa */
    .card-link:hover .hover-overlay {
        opacity: 1;
    }

    .card-link:hover .link-icon {
        opacity: 1;
        transform: translateY(0);
    }
}

/* ==========================================
   ESTADO 2: ACTIVE (AL HACER CLIC)(CLIC EN PC Y TAP EN MÓVIL)
   ========================================== */
/* Este sí se ejecutará en móviles gracias al @touchstart del HTML */


/* Cuando presionas con el clic izquierdo (estado active) */
.card-link:is(:active, .is-pressed) .article-card {
    transform: translateY(-2px) scale(0.98);
    /* Baja un poco y se encoge como un botón físico */
    filter: brightness(0.85);
    /* Se oscurece todo el componente */
    box-shadow: 0 5px 15px rgba(240, 179, 231, 0.1);
    /* Reduce la luz de la sombra */
    transition: all 0.1s ease;
    /* El clic debe ser rápido e instantáneo */
}



/* ==========================================
   TEXTOS Y CONTENIDO
   ========================================== */

.articles-card-content {
    padding: 1rem;
    /* Ajusta según tus necesidades */
    display: flex;
    flex-direction: column;
    flex-grow: 1;
}

h4 {
    place-content: center;
    font-family: 'Roboto', sans-serif;
    font-size: 1rem;
    font-weight: bold;
    text-align: center;
    margin: 0.5rem 0;
    color: #1E1B13;
    height: 4rem;
    /* Limita la altura del título */
    padding: 0 1rem;

}


.article-meta {
    font-size: 0.85rem;
    font-style: italic;
    /* Como en tu Figma */
    color: #4a4a4a;
    text-align: left;
    margin-bottom: 1rem;
}



.article-description {
    color: #333333;
    font-size: 0.95rem;
    line-height: 1.4;
    margin: 0;

    /* ESTAS 4 LÍNEAS CORTAN EL TEXTO A 4 LÍNEAS EXACTAS */
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;

    /* El número máximo de líneas que quieres mostrar */
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;

}
</style>
