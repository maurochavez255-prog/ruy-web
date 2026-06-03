<script setup lang="ts">
import { ref } from 'vue'

// ==========================================
// IMPORTS DE VUE
// ==========================================
import fondoHero from '@/assets/fondo1home@3x.png'
import fondoHeroMobile from '@/assets/FotoFondoMovil@2x.png'

import imagenRuy from '@/assets/Solo Ry HomeSolo ruy _Ho 1@3x.png'
import texturaIzq from '@/assets/texture-left3x.png'
import texturaDer from '@/assets/texture-right3x.png'

// Imágenes Escritorio Carrusel
import imgSlide1 from '@/assets/slide1(x2).png'
import imgSlide2 from '@/assets/slide2(x2).png'
import imgSlide3 from '@/assets/slide3(x2).png'

// Imágenes Móvil Carrusel (¡Crea/Añade estas imágenes a tus assets!)
import imgSlide1Mobile from '@/assets/slide1Mobile.png'
import imgSlide2Mobile from '@/assets/slide2Mobile.png'
import imgSlide3Mobile from '@/assets/slide3Mobile.png'

// ==========================================
// LÓGICA DE LA PARTE 3 (CARRUSEL)
// ==========================================
const slides = ref([
  {
    id: 1,
    image: imgSlide1,
    mobileImage: imgSlide1Mobile,
    subtitle: 'RUY ADRIÁN LÓPEZ-NUSSA',
    title: '2 LENGUAJES',
    buttonText: 'DISCOS BY RUY',
    buttonLink: '#'
  },
  {
    id: 2,
    image: imgSlide2,
    mobileImage: imgSlide2Mobile,
    subtitle: 'NUEVO LANZAMIENTO',
    title: 'BORROWED',
    buttonText: 'FILMS COMPOSITIONS',
    buttonLink: '#'
  },
  {
    id: 3,
    image: imgSlide3,
    mobileImage: imgSlide3Mobile,
    subtitle: 'EN VIVO',
    title: 'CONCIERTO',
    buttonText: 'MUSIC WORKSHOPS',
    buttonLink: '#'
  }
])

const currentIndex = ref(0)

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.value.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + slides.value.length) % slides.value.length
}

const goToSlide = (index: number) => {   /*Esta parte no la entendí muy bien*/
  currentIndex.value = index
}


</script>


<template>


  <main class="home-container">


    <section class="hero-section" :style="{
      '--bg-desktop': `url(${fondoHero})`,
      '--bg-mobile': `url(${fondoHeroMobile})`
    }">
      <img :src="imagenRuy" alt="Ruy López-Nussa" class="ruy-img">

    </section>

    <section class="resume-content" :style="{
      '--texture-left': `url(${texturaIzq})`,
      '--texture-right': `url(${texturaDer})`
    }">
      <p class="resume-texto">
        <strong>Ruy Adrián López-Nussa</strong> is a distinguished Cuban artist recognized globally as a
        <strong>virtuoso drummer and a composer</strong>.
      </p>

      <p class="resume-texto">
        Born into one of Cuba's most influential musical families, he is a leading force in Latin Jazz, known for his
        rhythmic, complexity and powerful international collaborations. Beyond the stage, he excels in film and media
        scoring, creating emotive compositions that merge orchestral and Latin textures. His compositional talent was
        officially recognized in 2021 when he secured the top award at the <em>IV SGAE 'Iñigo Montoya' Jazz
          Composition
          Competition in 2021 sponsored by SGAE</em>.
      </p>

      <p class="resume-texto"> <strong>López-Nussa remains an
          innovative presence, driving both the jazz and cinematic music industries forward.
        </strong></p>

      <div class="resume-accion">
        <a href="#" class="btn-see-more">See More</a>
      </div>
    </section>




    <section class="tercera-parte">
      <h2 class="section-title">RECENT PROJECTS</h2>

      <div class="slider-wrapper">
        <button class="nav-btn prev-btn" @click="prevSlide">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="arrow-icon">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div class="carousel-window">
          <transition-group name="fade" tag="div" class="slides-track">
            <div v-for="(slide, index) in slides" :key="slide.id" v-show="currentIndex === index" class="slide-item">
              <picture class="slide-picture-wrapper">
                <source :srcset="slide.mobileImage" media="(max-width: 768px)">
                <img :src="slide.image" class="slide-bg" alt="Project image" />
              </picture>

              <div class="magenta-overlay"></div>

              <div class="slide-content">
                <!-- <div class="text-block"> AQUÏ ESTAN LAS ETIQUETAS ESAS DE TEX
                  <p class="slide-subtitle">{{ slide.subtitle }}</p>
                  <h3 class="slide-main-title">{{ slide.title }}</h3>
                </div>-->
                <div class="button-block">
                  <a :href="slide.buttonLink" class="glow-btn">{{ slide.buttonText }}</a>
                </div>
              </div>
            </div>
          </transition-group>
        </div>

        <button class="nav-btn next-btn" @click="nextSlide">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="arrow-icon">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        <div class="dots-container">
          <button v-for="(slide, index) in slides" :key="slide.id" class="dot"
            :class="{ active: currentIndex === index }" @click="goToSlide(index)"></button>
        </div>
      </div>
    </section>





  </main>
</template>





<style scoped>
/* ==========================================
   ESTILOS GENERALES
   ========================================== */
.home-container {
  display: flex;
  flex-direction: column;

}


/* ==========================================
   1ERA PARTE: ESTILOS DEL HERO
   ========================================== */
.hero-section {
  width: 100%;
  /* min-height define qué tan alta se verá tu sección en pantallas de escritorio */
  /* height: 900px; (Esto de aquí puede servirme para hacer más pequeña la foto del principio) */
  /* Aquí estaba  que se veía bien pero lo cambié*/
  min-height: 85vh;
  max-height: 100vh;
  /* AQUÍ LE DECIMOS QUE USE LA VARIABLE DE ESCRITORIO */
  background-image: var(--bg-desktop);

  /* Propiedades esenciales para que el fondo cubra todo perfectamente sin deformarse */
  background-size: cover;
  background-position: center top;
  background-repeat: no-repeat;
  background-color: #000000;
  /* Fondo de respaldo mientras carga */

  /* --- LA MAGIA PARA PEGARLO A LA DERECHA --- */
  display: flex;
  justify-content: flex-end;
  /* Empuja a Ruy hacia la derecha */
  align-items: flex-end;
  /* Pega a Ruy abajo (ideal porque la foto está recortada en la cintura) */
}

/* Le damos estilos a la imagen para que sea responsive y no se deforme */
.ruy-img {
  max-height: 130vh;
  /* Evita que la foto sea más alta que la sección y se desborde */
  width: auto;
  object-fit: contain;
  /* padding-right: 5%; Si sientes que está DEMASIADO pegado al borde, quítale los comentariosa esta línea */
}


/* ==========================================
   2DA PARTE: ESTILOS 
   ========================================== */
.resume-content {
  position: relative;
  padding: 6rem 2rem;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* background-color: rgba(0, 0, 0, 0.2); capa de opacidad sutil en lugar de un color sólido*/

}

/* --- LA MAGIA PARA LAS DOS TEXTURAS SEPARADAS --- */
.resume-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  /* Cargamos múltiples fondos separados por coma.
     El orden importa: el primero en la lista es el que está 'más arriba' visualmente. */
  background-image:
    var(--texture-left),
    /* Capa de la izquierda */
    var(--texture-right);
  /* Capa de la derecha */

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
}

.resume-texto {
  position: relative;
  font-family: 'Roboto', sans-serif;
  font-size: 1.5rem;
  font-weight: 400;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.9);
  /* Un blanco con buena opacidad para resaltar */
  margin-bottom: 2.5rem;
  text-align: justify;
  width: 100%;
  max-width: 785px;
  z-index: 1
}

.resume-texto strong {
  font-weight: 600;
  color: #ffffff;

}

.resume-texto em {
  font-weight: 100;
  color: #ffffff;

}

.resume-accion {
  display: flex;
  justify-content: flex-end;
  width: 100%;
  max-width: 750px;
  z-index: 1;
}

.btn-see-more {
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 0.9rem;
  text-decoration: none;
  padding: 10px 28px;
  border: 2px solid #FFD7F7;
  color: #FFD7F7;
  border-radius: 16px;
  transition: all 0.3s ease;
}

.btn-see-more:hover {
  background-color: #FFD7F7;
  color: #330833;
  font-weight: 500;
}



/* ==========================================
   3ERA PARTE: RECENT PROJECTS (CARRUSEL)
   ========================================== */
.tercera-parte {
  width: 100%;
  padding: 5rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.section-title {
  font-family: 'Roboto', sans-serif;
  font-size: 2.8rem;
  font-weight: 500;
  color: #d8c8d1;
  margin-bottom: 2.5rem;
  letter-spacing: 1px;
  white-space: nowrap;
}

.slider-wrapper {
  position: relative;

  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.carousel-window {
  width: 100%;
  height: 400px;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
}

.slides-track {
  width: 100%;
  height: 100%;
  position: relative;
}

.slide-item {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.slide-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.magenta-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #6D0070;
  mix-blend-mode: color-dodge;
  opacity: 60%;
}

.slide-content {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 3rem 4rem;
  display: flex;
  justify-content: end;
  align-items: flex-end;
  z-index: 10;
}

.text-block {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.slide-subtitle {
  font-family: 'Roboto', sans-serif;
  font-size: 1rem;
  font-weight: 300;
  letter-spacing: 2px;
  color: #ffffff;
  margin: 0;
}

.slide-main-title {
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 4.5rem;
  font-weight: 800;
  line-height: 1;
  color: #ffffff;
  text-transform: uppercase;
  margin: 0;
}

.glow-btn {
  display: inline-block;
  background-color: rgb(255, 251, 255);
  color: #261625;
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 1.1rem;
  padding: 0.8rem 2.5rem;
  border-radius: 30px;
  text-decoration: none;
  box-shadow: 0 0 40px 20px rgba(255, 255, 255, 0.4);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

}

.glow-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 0 50px 25px rgba(255, 255, 255, 0.5);
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background-color: #d8c8d1;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 20;
  transition: background-color 0.2s ease;
}

.nav-btn:hover {
  background-color: #FFFBFF;
}

.arrow-icon {
  width: 24px;
  height: 24px;
  color: #000000;
}

.prev-btn {
  left: -25px;
}

.next-btn {
  right: -25px;
}

.dots-container {
  display: flex;
  gap: 0.8rem;
  margin-top: 1.5rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.3);
  border: none;
  cursor: pointer;
  padding: 0;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.dot.active {
  background-color: #ffffff;
  transform: scale(1.2);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}




/* ==========================================
   MEDIA QUERIES GLOBALES (Móviles)
   ========================================== */
@media (max-width: 768px) {
  .hero-section {
    background-image: var(--bg-mobile);
    background-position: center center;
    /* Opcional: Centra mejor la foto en móvil */

    justify-content: center;
    align-items: flex-end;
    /* Pega a Ruy bien abajo */
  }

  .resume-content {
    padding: 4rem 1.5rem;
  }

  .resume-texto {
    font-size: 1rem;
  }

  .slide-main-title {
    font-size: 2.5rem;
  }

  .slide-content {
    flex-direction: column;
    align-items: flex-start;
    padding: 2rem;
    gap: 1.5rem;
  }




  .ruy-img {
    height: 85vh;
    width: auto;
    max-width: none;
    object-position: bottom center;

    /* === TU IDEA: AJUSTE MANUAL === */
    position: relative;

    /* Esto lo empujará hacia la izquierda. 
       Juega con este valor (ponle 10%, 25%, o píxeles como 80px) 
       hasta que Ruy quede exactamente en el centro de tu pantalla */
    right: 40vw;
  }

  .resume-content {
    padding: 4rem 1.5rem;
  }

  /* ... tus estilos de .ruy-img ... */

  /* 1. EL CONTENEDOR PADRE: Le quitamos el flexbox que lo obligaba 
        a estar abajo para poder centrar cosas libremente */
  .slide-content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* Ahora ocupa toda la card */
    padding: 0;
    /* Quitamos el padding para no desfasar el centro */
    display: block;
    /* Quitamos flexbox */
    z-index: 10;
  }

  /* 2. EL CONTENEDOR DEL BOTÓN: Ocupa toda la card para poder centrar su hijo */
  .button-block {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  /* 3. EL BOTÓN: Centrado absoluto perfecto */
  .glow-btn {
    position: absolute;
    /* Debe ser absolute para moverse libremente */
    top: 50%;
    /* Lo baja a la mitad */
    left: 50%;
    /* Lo mueve a la mitad horizontalmente */
    transform: translate(-50%, -50%);
    /* Lo centra en sí mismo */

    text-align: center;
    white-space: nowrap;

    /* Si lo ves muy grande en móvil, puedes achicarlo un poco aquí */
    font-size: 0.9rem;
    padding: 0.7rem 2rem;

  }

  .glow-btn:hover {
    transform: scale(1.05);
    box-shadow: 0 0 50px 25px rgba(255, 255, 255, 0.5);
    transform: translate(-50%, -50%) scale(1.05);
  }
}
</style>