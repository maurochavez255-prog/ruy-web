  <script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue'
  import { useRouter } from 'vue-router' // NUEVO: Para manejar la navegación interna
  // ==========================================
  // IMPORTS DE VUE
  // ==========================================
  const router = useRouter()

  import ConcertsModal from '@/components/ConcertsModal.vue'
  const isConcertsModalOpen = ref(false)
  import fondoHero from '@/assets/fondo1home@3x.webp'
  import fondoHeroMobile from '@/assets/FotoFondoMovil@2x.webp'
  import fondoHeroTablet from '@/assets/FondoformatoTablet.webp'



  // import imagenRuy from '@/assets/Solo Ry HomeSolo ruy _Ho 1@3x.png'
  import imagenRuy from '@/assets/SoloRuy.webp'


  import texturaIzq from '@/assets/texture-left3x.webp'
  import texturaDer from '@/assets/texture-right3x.webp'

  // Imágenes Escritorio Carrusel
  import imgSlide1 from '@/assets/slide1(x2).webp'
  import imgSlide2 from '@/assets/slide2(x2).webp'
  import imgSlide3 from '@/assets/slide3(x2).webp'

  // Imágenes Móvil Carrusel (¡Crea/Añade estas imágenes a tus assets!)
  import imgSlide1Mobile from '@/assets/slide1Mobile.webp'
  import imgSlide2Mobile from '@/assets/slide2Mobile.webp'
  import imgSlide3Mobile from '@/assets/slide3Mobile.webp'

  // ==========================================
  // LÓGICA DE LA PARTE 3 (CARRUSEL)
  // ==========================================
  const slides = ref([
    {
      id: 1,
      image: imgSlide1,
      mobileImage: imgSlide1Mobile,
      subtitle: 'RUY ADRIÁN LÓPEZ-NUSSA',
      title: 'TRAFICANDO',
      buttonText: 'ALBUMS',
      buttonLink: 'discography#discos'
    },
    {
      id: 2,
      image: imgSlide2,
      mobileImage: imgSlide2Mobile,
      subtitle: 'NUEVO LANZAMIENTO',
      title: 'BORROWED',
      buttonText: 'FILMS COMPOSITIONS',
      buttonLink: 'media#filmes'
    },
    {
      id: 3,
      image: imgSlide3,
      mobileImage: imgSlide3Mobile,
      subtitle: 'EN VIVO',
      title: 'CONCIERTO',
      buttonText: 'CUBAN WORKSHOPS',
      buttonLink: 'workshop#available-workshops'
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

  // ==========================================
  // NUEVO: LÓGICA TÁCTIL PARA EL CARRUSEL
  // ==========================================
  const pressedSlide = ref<number | null>(null)

  const handleSlideClick = (e: MouseEvent, id: number, link: string) => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    if (isTouchDevice) {
      e.preventDefault(); // Detenemos la navegación instantánea
      pressedSlide.value = id;

      // Esperamos 150ms para la animación táctil
      setTimeout(() => {
        pressedSlide.value = null;

        // Si es un link externo abre en otra pestaña, si es interno usa Vue Router
        if (link.startsWith('http')) {
          window.open(link, '_blank', 'noopener,noreferrer');
        } else if (link !== '#') {
          router.push(link);
        }
      }, 150);
    }

  }

  /*==================================================*/
  /*Lógica de animación del HERO SECTION (Con TypeScript)*/
  /*====================================================*/
  // 1. Le decimos a TS que esto será un Canvas de HTML o Nulo
  const canvasRef = ref<HTMLCanvasElement | null>(null)

  // 2. Le decimos a TS que esto será un número (el ID de la animación)
  let animationFrameId: number

  onMounted(() => {
    const canvas = canvasRef.value
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return // Aseguramos que ctx exista para que TS no llore

    let width = canvas.width = canvas.offsetWidth
    let height = canvas.height = canvas.offsetHeight

    // 3. Declaramos cómo será nuestra clase Particle para TS
    class Particle {
      x: number
      y: number
      radius: number
      vx: number
      vy: number
      alpha: number

      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.radius = Math.random() * 2 + 1
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 1) * 0.5
        this.alpha = Math.random() * 0.6 + 0.1
      }

      update() {
        this.x += this.vx
        this.y += this.vy

        if (this.y < 0) this.y = height
        if (this.x < 0) this.x = width
        if (this.x > width) this.x = 0
      }

      draw() {
        if (!ctx) return
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)

        ctx.fillStyle = `rgba(225, 225, 225, ${this.alpha})`
        ctx.shadowBlur = 15
        ctx.shadowColor = `rgba(255, 116, 251, ${this.alpha})`

        ctx.fill()
      }
    }

    // 4. Le decimos a TS que esto es un Array de la clase Particle
    const particles: Particle[] = []
    const particleCount = 70

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      particles.forEach(p => {
        p.update()
        p.draw()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', handleResize)

    onUnmounted(() => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
      window.removeEventListener('resize', handleResize)
    })
  })

</script>


 
 
 
 
 <template>


  <main class="home-container anim-fade-in">


    <section class="hero-section" :style="{
      '--bg-desktop': `url(${fondoHero})`,
      '--bg-mobile': `url(${fondoHeroMobile})`,
      '--bg-tablet': `url(${fondoHeroTablet})`

    }">
      <!-- a continuación el botón que me muestra los conciertos -->
      <div class="hero-cta">
        <button type="button" class="btn-concerts" @click="isConcertsModalOpen = true">
          Concerts
        </button>
      </div>

      <canvas ref="canvasRef" class="particles-canvas"></canvas>
      <div class="hero-glow"></div>
      <img :src="imagenRuy" alt="Ruy López-Nussa" class="ruy-img anim-ruy-foto">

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
        officially recognized in 2021 when he secured the top award at the <em>IV SGAE 'Tete Montoliu' Jazz
          Composition
          Competition</em>.
      </p>

      <p class="resume-texto"> <strong>López-Nussa remains an
          innovative presence, driving both the jazz and cinematic music industries forward.
        </strong></p>

      <div class="resume-accion">
        <router-link to="/Bio#vida" class="btn-see-more">See More</router-link>
      </div>



    </section>


    <section class="tercera-parte">
      <div class="divider">
        <div class="linea linea-1"></div>
        <div class="linea linea-2"></div>
        <div class="linea linea-3"></div>
        <div class="linea linea-4"></div>
        <div class="linea linea-5"></div>
      </div>


      <h2 class="section-title">RECENT PROJECTS</h2>

      <div class="slider-wrapper">
        <button class="nav-btn prev-btn" @click="prevSlide">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="arrow-icon">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div class="carousel-window">
          <transition-group name="fade" tag="div" class="slides-track">
            <RouterLink v-for="(slide, index) in slides" :key="slide.id" v-show="currentIndex === index"
              :to="slide.buttonLink" class="slide-item" :class="{ 'is-pressed': pressedSlide === slide.id }"
              @click="handleSlideClick($event, slide.id, slide.buttonLink)">
              <picture class="slide-picture-wrapper">
                <source :srcset="slide.mobileImage" media="(max-width: 768px)">
                <img :src="slide.image" class="slide-bg inner-img" alt="Project image" />
              </picture>

              <div class="magenta-overlay"></div>

              <div class="slide-content">
                <div class="label-block">
                  <span class="slide-label">{{ slide.buttonText }}</span>
                </div>
              </div>
            </RouterLink>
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




    <ConcertsModal v-model="isConcertsModalOpen" />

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
  position: relative;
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

  overflow: hidden;
  /* Evita que la imagen desbordada cause scroll horizontal */
}




/* Estilos para nuestro nuevo Canvas */
.particles-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  /* El Z-index decide en qué capa van. 
       - Dale 0 o 1 si quieres que vayan POR DETRÁS de las letras y la foto.
       - Dale un número alto (ej. 10) si quieres que el polvillo pase POR ENCIMA de Ruy y las letras. */
  z-index: 1;

  /* ¡MUY IMPORTANTE! Evita que el canvas intercepte los clics del mouse */
  pointer-events: none;
}


/*DESTELLO*/
/* ==========================================
   NUEVO: CAPA DE LUZ Y DESTELLO MAGENTA
   ========================================== */
.hero-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  /* Un degradado radial que nace desde el centro-izquierda.
     Simula un foco de luz morado iluminando el polvo. */
  background: radial-gradient(circle at 75% 50%, rgba(255, 116, 251, 0.45) 0%, transparent 50%);

  /* El modo 'screen' o 'color-dodge' hace que actúe como luz real,
     fusionándose con la foto de fondo en lugar de solo taparla. */
  mix-blend-mode: screen;

  /* Lo ponemos en el nivel 0, justo detrás de las partículas (z-index: 1) 
     y de Ruy para que parezca que la luz viene del fondo. */
  z-index: 0;
  pointer-events: none;
  visibility: hidden;
  /* Esto oculta la capa hasta que inicie la animación *

  /* Disparamos la animación del destello al cargar */
  animation: flashDestello 2.5s ease-out 1s forwards;
}

/* Animación del Destello Inicial */
@keyframes flashDestello {
  0% {
    visibility: visible;
    opacity: 0;
    filter: brightness(1);
  }

  /* En el 15% del tiempo pega un fogonazo de luz intensa */
  30% {
    opacity: 1;
    filter: brightness(2.5);
  }

  /* Luego se relaja lentamente hasta quedar como luz ambiental sutil */
  100% {
    opacity: 0.7;
    /* Deja este valor más alto si quieres más morado, o bájalo a 0.4 si lo quieres más sutil */
    filter: brightness(0.5);
    visibility: visible;
  }
}



.hero-cta {
  position: absolute;
  left: 90%;
  bottom: 70%;
  z-index: 3;
}

.btn-concerts {
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  letter-spacing: 0.8px;
  padding: 12px 30px;
  border: 2px solid #FFD7F7;
  background: rgba(51, 8, 51, 0.55);
  color: #FFD7F7;
  border-radius: 16px;
  cursor: pointer;
  backdrop-filter: blur(6px);
  transition: all 0.25s ease;
}

.btn-concerts:hover {
  background-color: #FFD7F7;
  color: #330833;
}

/* Le damos estilos a la imagen para que sea responsive y no se deforme */
.ruy-img {
  max-height: 130vh;
  /* Evita que la foto sea más alta que la sección y se desborde */
  width: auto;
  object-fit: contain;
  /* padding-right: 5%; Si sientes que está DEMASIADO pegado al borde, quítale los comentariosa esta línea */
  /* 1. Le damos posición relativa para poder controlarlo con el z-index */
  position: relative;

  /* 2. Lo ponemos en la capa intermedia (Fondo: 0, Partículas: 1, Ruy: 2, Luz ambiental: 3) */
  z-index: 2;

  /* 3. EFECTO LUZ DE SOSLAYO (Rim Light). 
        El valor -15px empuja el resplandor hacia la izquierda del cuerpo de Ruy, 
        haciendo que parezca que la luz choca contra él. */
  filter: drop-shadow(-15px 0px 30px rgba(255, 116, 251, 0.25));
}


/* ==========================================
    2DA PARTE: ESTILOS 
    ========================================== */
.resume-content {
  position: relative;
  padding: 6rem 2rem;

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
  backdrop-filter: blur(6px);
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

/* Estado PRESIONADO (Clic en PC o Toque en Móvil) */
.btn-see-more:active {
  background-color: #FFD7F7;
  color: #330833;
  box-shadow: inset 0 0 0 100px rgba(0, 0, 0, 0.15);
  /* Sombra interna del 15% */
  transform: scale(0.96);
  /* Efecto de hundimiento físico */
  transition: transform 0.01s ease, background-color 0.01s ease;
}







/* ==========================================
    3ERA PARTE: RECENT PROJECTS (CARRUSEL)
    ========================================== */



/* Contenedor del divisor */
.divider {
  display: flex;
  flex-direction: column;
  gap: 7px;
  /* Separación vertical entre las líneas. Ajusta este valor según tu Figma */
  width: 100vw;
  margin-bottom: 3rem;
  /* Espaciado arriba y abajo del divisor para que respire */

  mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);


  /* 2. Lo pegamos arriba del todo cancelando el padding-top del padre si lo tuviera */
  margin-top: -5rem;
  /* Cambia este valor por el padding-top real que tenga tu Sección 3 */

  /* 3. Le damos espacio ABAJO para que el contenido de la Sección 3 no se le pegue */
  margin-bottom: 3rem;

}

/* Estilo base para todas las líneas */
.linea {
  width: 100%;
  /* Degradado de gris brillante a negro, de izquierda a derecha */
  background: linear-gradient(to right, #ececec, #000000);
}

/* Grosores decrecientes específicos */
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
  height: 1px;
}

.linea-5 {
  height: 1px;
}


.tercera-parte {

  padding: 5rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.section-title {
  font-family: 'Roboto', sans-serif;
  font-size: clamp(2rem, 3vw, 3rem);
  font-weight: 400;
  color: #330833;
  margin-bottom: 4rem;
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

/* --- LA DIAPOSITIVA (Ahora es un enlace completo) --- */
.slide-item {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: block;
  /* Importante al ser RouterLink */
  text-decoration: none;
  cursor: pointer;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s ease, filter 0.2s ease;
}

.slide-picture-wrapper {
  width: 100%;
  height: 100%;
  display: block;
}

.slide-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
  /* Zoom suave */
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
  transition: opacity 0.3s ease;
}

.slide-content {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 2.5rem 3.5rem;
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  z-index: 10;
}






/* --- LA NUEVA ETIQUETA (Efecto Disolvencia de Figma) --- */
.slide-label {
  position: relative;
  /* Necesario para anclar la nube de luz detrás */
  display: inline-block;
  color: #330833;
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 1.8rem;

  /* Un poco más grande para escritorio */
  letter-spacing: 1.5px;
  line-height: 1rem;
  text-transform: uppercase;
  z-index: 10;
  transition: transform 0.3s ease;

}

/* LA MAGIA DE FIGMA: La capa de disolvencia/halo de luz */
.slide-label::before {
  content: '';
  position: absolute;
  width: auto;
  height: auto;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  /* Hacemos que la luz sea un poco más ancha y alta que el texto */
  width: 120%;
  height: 300%;

  /* El color transparente y el súper desenfoque que te dio Figma */
  background: rgba(255, 251, 255, 90%);

  filter: blur(20px);
  -webkit-filter: blur(20px);

  border-radius: 50px;
  z-index: -1;
  /* Lo enviamos detrás del texto */
  pointer-events: none;
  /* Evita que estorbe al hacer clic */
  transition: 0.3s ease;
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


/* --- ESTADOS HOVER (ESCRITORIO) --- */
@media (hover: hover) {
  .slide-item:hover .inner-img {
    transform: scale(1.05);
    /* Efecto cinemático de zoom a la foto */
  }

  .slide-item:hover .slide-label {

    /* Cambia al tono rosa de tu paleta */
    transform: translateY(-3px);

  }
}

/* --- ESTADO PRESIONADO (MÓVIL Y CLIC) --- */
.slide-item:is(:active, .is-pressed) {
  transform: scale(0.97);
  /* Todo el carrusel se encoge un poquito */
  filter: brightness(0.7);
  /* Y se oscurece */
  transition: all 0.1s ease;
}


@media (max-width: 1024px) and (min-width: 769px) {
  .hero-section {
    background-image: var(--bg-tablet);

    /* 1. Ajuste de imagen para ver el 100% del ancho siempre */
    background-size: 100% auto;
    /* O bien 'contain' */
    background-position: center top;
    background-repeat: no-repeat;

    width: 100%;

    /* 2. Anulamos los altos fijos de escritorio (85vh / 100vh) */
    min-height: auto;
    max-height: none;
    height: auto;

    /* 3. Mantenemos la proporción exacta de la imagen */
    /* Reemplaza 1024 / 600 por el ancho y alto real en px de tu imagen de tablet */
    aspect-ratio: 1024 / 570;
  }

  .ruy-img {
    display: none;
  }
}

/* ==========================================
    MEDIA QUERIES GLOBALES (Móviles)
    ========================================== */
@media (max-width: 768px) {
  .btn-see-more:active {
    background-color: #FFD7F7;
    color: #330833;
    box-shadow: inset 0 0 0 100px rgba(0, 0, 0, 0.15);
    /* Sombra interna del 15% */
    transform: scale(0.96);
    /* Efecto de hundimiento físico */
    transition: transform 0.01s ease, background-color 0.01s ease;
  }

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

  .hero-cta {
    left: 35%;
    bottom: 65%;
    transform: translateX(-50%);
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


  .resume-content::before {
    background-size: cover;
    /* Ajusta el tamaño de las texturas para que se vean bien en móvil */
    opacity: 0.4
  }

  /* ... tus estilos de .ruy-img ... */

  /* 1. EL CONTENEDOR PADRE: Le quitamos el flexbox que lo obligaba 
          a estar abajo para poder centrar cosas libremente */


  .slide-content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 110%;
    /* Obligamos a que ocupe todo el alto del slide */
    display: flex;
    /* Activamos Flexbox */
    justify-content: center;
    /* Centra horizontalmente */
    align-items: center;
    /* Centra verticalmente */
    padding: 0;
  }


  .label-block {
    /* Quitamos el position: absolute y el transform */
    position: static;

  }

  .slide-label {
    font-size: 1.3rem;

    /* Texto adaptado al móvil */
  }

  .slide-label::before {
    /* Reducimos el blur un poco en móvil para que no manche toda la foto */
    filter: blur(15px);
    -webkit-filter: blur(15px);
    width: 500%;
    height: 250%;
    background: rgba(255, 251, 255, 90%);

  }
}


/*----------------
 ANIMACIONES 
------------------*/

/* 1. Definimos la animación de Fade In Simple (Para el fondo y el Navbar) */
@keyframes fadeInSimple {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

/* 2. Definimos la animación de Fade In desde la Derecha (Para la foto de Ruy) */
@keyframes slideInFromRight {
  from {
    opacity: 0;
    transform: translateX(100px);
    /* Empieza 100px más a la derecha */
  }

  to {
    opacity: 1;
    transform: translateX(0);
    /* Termina en su posición original */
  }
}

/* 3. Definimos la animación desde Arriba (Para el Navbar, queda muy elegante) */
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-50px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Clases utilitarias listas para usar */
.anim-fade-in {
  animation: fadeInSimple 1.5s ease-in-out forwards;
}



.anim-ruy-foto {
  opacity: 0;
  /* Empieza invisible */
  /* Dura 1.2s, tiene un efecto suave al final (ease-out), y espera 1 segundo antes de empezar */
  animation: slideInFromRight 1.2s cubic-bezier(0.25, 1, 0.5, 1) 1s forwards;
}
</style>

