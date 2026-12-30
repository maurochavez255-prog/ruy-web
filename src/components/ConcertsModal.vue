<!-- ==========================================
     1. LÓGICA (SCRIPT SETUP + TYPESCRIPT)
     Aquí vive el "cerebro" del componente.
     ========================================== -->
<script setup lang="ts">

// Importamos las herramientas reactivas de Vue que necesitamos:
// - ref: crea una variable reactiva (cuando cambia, la vista se actualiza sola).
// - computed: crea un valor calculado que depende de otras variables reactivas.
// - watch: observa un valor y ejecuta código cada vez que ese valor cambia.
// - onUnmounted: se ejecuta justo cuando el componente se destruye/quita de la pantalla
import { ref, computed, watch, nextTick, onUnmounted } from 'vue'

// Importamos los datos de los conciertos.
import concertsData, { type MonthGroup } from '@/data/concerts'


// defineProps define los datos que este componente RECIBE desde su padre (HomeView.vue).
// Aquí recibe "modelValue" (booleano: true = modal abierto, false = modal cerrado).
// Usar el nombre exacto "modelValue" permite conectarlo con v-model en HomeView.vue.
const props = defineProps<{
    modelValue: boolean
}>()

const concertsPdfUrl = `${import.meta.env.BASE_URL}docs/upcoming-concerts-2027.pdf`
// defineEmits define los eventos que este componente ENVÍA hacia su padre (HomeView.vue).
// El evento "update:modelValue" es el estándar de v-model para avisar al padre que cierre el modal.
const emit = defineEmits<{
    (e: 'update:modelValue', value: boolean): void
}>()



// Guardamos los datos importados asegurándole a TypeScript que cumplen la estructura MonthGroup[].
const months: MonthGroup[] = concertsData

// Índice del mes actualmente seleccionado (0 = Enero, 1 = Febrero, ..., 4 = Mayo).
const activeMonthIndex = ref(0)

// Propiedad computada: devuelve automáticamente el objeto del mes que está activo ahora mismo.
// Fallback seguro para que TypeScript sepa que nunca es undefined
const currentMonth = computed<MonthGroup>(() => {
    return months[activeMonthIndex.value] ?? {
        month: '',
        shortLabel: '',
        events: []
    }
})

const tabsListRef = ref<HTMLElement | null>(null)
const tabRefs = ref<(HTMLButtonElement | null)[]>([])

const scrollActiveTabIntoView = async (behavior: ScrollBehavior = 'smooth') => {
    await nextTick()
    const activeEl = tabRefs.value[activeMonthIndex.value]
    const container = tabsListRef.value
    if (!activeEl || !container) return
    // Calcula la posición real del botón dentro del área desplazable del contenedor
    const targetLeft =
        activeEl.offsetLeft - container.offsetLeft

    container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior
    })
}

watch(activeMonthIndex, () => {
    scrollActiveTabIntoView('smooth')
})

// Función para cerrar el modal: le avisa al padre (HomeView) que ponga modelValue en false.
const closeModal = () => {
    emit('update:modelValue', false)
}


// Avanza al mes siguiente.
// El operador % (módulo) hace que al pasar del último mes vuelva automáticamente al primero (0).
const nextMonth = () => {
    if (!months.length) return
    activeMonthIndex.value = (activeMonthIndex.value + 1) % months.length
}


// Retrocede al mes anterior.
// Sumar months.length evita números negativos cuando estás en el índice 0 y regresas al último mes.
const prevMonth = () => {
    if (!months.length) return
    activeMonthIndex.value = (activeMonthIndex.value - 1 + months.length) % months.length
}


// Manejador de teclado para mejorar la accesibilidad y comodidad:
// - Esc cierra el modal.
// - Flecha derecha avanza al siguiente mes.
// - Flecha izquierda retrocede al mes anterior.
const handleKeydown = (e: KeyboardEvent) => {
    if (!props.modelValue) return
    if (e.key === 'Escape') closeModal()
    if (e.key === 'ArrowRight') nextMonth()
    if (e.key === 'ArrowLeft') prevMonth()
}



// Observador (watch): vigila si props.modelValue cambia (cuando se abre o se cierra el modal).
watch(
    () => props.modelValue,
    (isOpen) => {
        if (isOpen) {
            activeMonthIndex.value = 0
            document.body.style.overflow = 'hidden'// Bloquea el scroll de la página de atrás
            window.addEventListener('keydown', handleKeydown)
            scrollActiveTabIntoView('auto')
        } else {
            document.body.style.overflow = ''// Devuelve el scroll normal a la página
            window.removeEventListener('keydown', handleKeydown)// Desactiva los atajos de teclado
        }
    }
)

// Limpieza de seguridad: si el usuario cambia de ruta en Vue mientras el modal estaba abierto,
// esto restaura el scroll y quita el evento del teclado para no dejar la página bloqueada.
onUnmounted(() => {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', handleKeydown)
})
</script>

<!-- ==========================================
     2. PLANTILLA (TEMPLATE / HTML)
     Aquí vive lo que el usuario ve en pantalla.
     ========================================== -->
<template>
    <Teleport to="body">
        <Transition name="modal-fade">

            <!-- Fondo oscuro semitransparente.
           v-if="modelValue": solo existe en pantalla si está abierto.
           @click.self="closeModal": cierra el modal SOLO si haces clic en el fondo oscuro
           (y NO si haces clic dentro de la tarjeta del modal). -->
            <div v-if="modelValue" class="modal-backdrop" @click.self="closeModal">


                <!-- Tarjeta principal del modal.
             role="dialog" y aria-* ayudan a lectores de pantalla (accesibilidad). -->
                <div class="modal-card" role="dialog" aria-modal="true" aria-label="Upcoming Concerts 2027">

                    <!-- CABECERA: título y botón de cerrar -->
                    <header class="modal-header">
                        <div>
                            <p class="modal-kicker">TOUR SCHEDULE</p>
                            <h2 class="modal-title">Upcoming Concerts
                                <span class="title-end">
                                    2027
                                    <a :href="concertsPdfUrl" download="Upcoming-Concerts-2027.pdf" target="_blank"
                                        rel="noopener" class="download-pdf-link" title="Download PDF"
                                        aria-label="Download upcoming concerts 2027 PDF">

                                        <!-- download PDF -->
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                            stroke-linecap="round" stroke-linejoin="round" class="download-icon"
                                            aria-hidden="true">
                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                            <polyline points="7 10 12 15 17 10" />
                                            <line x1="12" y1="15" x2="12" y2="3" />
                                        </svg>
                                        <span class="download-text-desktop">Download PDF</span>
                                        <span class="download-text-mobile">PDF</span>
                                    </a>
                                </span>
                            </h2>

                        </div>
                        <button class="close-btn" @click="closeModal" aria-label="Close concerts modal">
                            ✕
                        </button>
                    </header>

                    <!-- BARRA DE PESTAÑAS Y FLECHAS -->
                    <div class="tabs-bar">
                        <button class="arrow-btn" @click="prevMonth" aria-label="Previous month">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                class="arrow-icon">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>


                        <!-- Contenedor de las pestañas de los 5 meses -->
                        <div ref="tabsListRef" class="tabs-list" role="tablist">
                            <!-- v-for recorre el arreglo months y crea un botón por cada mes.
                            :key es un identificador único obligatorio en v-for.
                            :class="{ active: ... }" añade la clase CSS "active" solo al mes seleccionado.
                            @click cambia activeMonthIndex al índice de la pestaña pulsada. -->
                            <button v-for="(item, index) in months" :key="item.month"
                                :ref="(el) => { tabRefs[index] = el as HTMLButtonElement | null }" role="tab"
                                :aria-selected="activeMonthIndex === index" class="tab-btn"
                                :class="{ active: activeMonthIndex === index }" @click="activeMonthIndex = index">
                                {{ item.shortLabel }}
                            </button>
                        </div>

                        <!-- Flecha derecha: llama a nextMonth -->
                        <button class="arrow-btn" @click="nextMonth" aria-label="Next month">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                class="arrow-icon">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </div>


                    <!-- CUERPO DEL MODAL: lista de conciertos del mes activo -->
                    <div class="modal-body">
                        <div class="month-heading">
                            <!-- Muestra el nombre completo del mes actual y cuántas fechas tiene -->
                            <h3>{{ currentMonth.month }}</h3>
                            <span>{{ currentMonth.events.length }} dates</span>
                        </div>

                        <ul class="events-list">
                            <!-- v-for recorre solo los conciertos (events) del mes actualmente seleccionado -->
                            <li v-for="(ev, idx) in currentMonth.events" :key="`${currentMonth.month}-${idx}`"
                                class="event-row">
                                <div class="event-date">{{ ev.date }}</div>
                                <div class="event-details">
                                    <!-- v-if="ev.venue": solo muestra el nombre de la sala si no está vacío -->
                                    <strong v-if="ev.venue" class="event-venue">{{ ev.venue }}</strong>
                                    <span class="event-location">{{ ev.location }}</span>
                                </div>
                                <div class="event-artist">{{ ev.withArtist }}</div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>


<!-- ==========================================
     3. ESTILOS (CSS SCOPED)
     "scoped" hace que estos estilos SOLO afecten
     a ConcertsModal.vue y no rompan otras páginas.
     ========================================== -->
<style scoped>
.arrow-icon {
    width: 24px;
    height: 24px;
}

/* Fondo oscuro que cubre toda la ventana del navegador */
.modal-backdrop {
    position: fixed;
    /* Fijo respecto a la pantalla, aunque haya scroll */
    inset: 0;
    /* Atajo para top: 0; right: 0; bottom: 0; left: 0; */
    background: rgba(10, 2, 12, 0.82);
    /* Negro morado translúcido */
    backdrop-filter: blur(8px);
    /* Difumina el fondo de la web */
    display: flex;
    align-items: center;
    /* Centra verticalmente la tarjeta */
    justify-content: center;
    /* Centra horizontalmente la tarjeta */
    padding: 1.25rem;
    /* Espacio de respiro en pantallas pequeñas */
    z-index: 9999;
    /* Asegura que esté por encima de la NavBar y todo lo demás */
}

/* Tarjeta central del modal */
.modal-card {
    width: 100%;
    max-width: 780px;
    /* Ancho máximo en escritorio */
    max-height: 85vh;
    /* No supera el 85% del alto de la pantalla */
    display: flex;
    flex-direction: column;
    /* Cabecera arriba, pestañas en medio, lista abajo */
    background: linear-gradient(160deg, #220624 0%, #0d030e 100%);
    border: 1px solid rgba(255, 215, 247, 0.35);
    border-radius: 18px;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
    color: #ffffff;
    font-family: 'Roboto', sans-serif;
    overflow: hidden;
    /* Evita que el contenido interno se salga de las esquinas redondeadas */
}

/* Cabecera del modal */
.modal-header {
    display: flex;
    justify-content: space-between;
    /* Texto a la izquierda, botón X a la derecha */
    align-items: flex-start;
    padding: 1.5rem 1.75rem 1rem;
    border-bottom: 1px solid rgba(255, 215, 247, 0.14);
}

/* Subtítulo pequeño en magenta */
.modal-kicker {
    font-size: 0.75rem;
    letter-spacing: 2px;
    color: #ff74fb;
    margin-bottom: 0.25rem;
}

/* Título principal del modal */
.modal-title {
    font-size: 1.5rem;
    font-weight: 500;
    color: #ffd7f7;
    line-height: 1.25;
    align-items: center;
    flex-wrap: nowrap;
    gap: 0.75rem;
    white-space: nowrap;
}

.title-end {
    display: inline-flex;
    align-items: center;
    gap: 0.85rem;
    padding-top: 0.5rem;
    white-space: nowrap;
}

.download-pdf-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.28rem 0.68rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 215, 247, 0.38);
    background: rgba(255, 215, 247, 0.08);
    color: #ffd7f7;
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 0.3px;
    line-height: 1.2;
    text-decoration: none;
    transition: all 0.2s ease;
}

.download-pdf-link:hover {
    background: #ffd7f7;
    color: #330833;
    border-color: #ffd7f7;
}

.download-pdf-link:active {
    transform: scale(0.96);
}

.download-icon {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
}

.download-text-mobile {
    display: none;
}

/* Botón circular para cerrar (X) */
.close-btn {
    flex-shrink: 0;
    background: transparent;
    /* border: 1px solid rgba(255, 215, 247, 0.3); */
    color: #ffd7f7;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1rem;
    transition: all 0.2s ease;
}

.close-btn:hover {

    color: #330833;
}

/* Barra horizontal que agrupa flecha izquierda + pestañas + flecha derecha */
.tabs-bar {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.9rem 1.25rem;
    background: rgba(255, 255, 255, 0.03);
    border-bottom: 1px solid rgba(255, 215, 247, 0.12);
}

/* Lista desplazable de pestañas (útil en móvil si no caben las 5 juntas) */
.tabs-list {
    display: flex;
    flex: 1;
    /* Ocupa todo el espacio disponible entre las dos flechas */
    gap: 0.4rem;
    overflow-x: auto;
    /* Permite deslizar horizontalmente en pantallas estrechas */
    scrollbar-width: none;
    /* Oculta la barra de scroll en Firefox */
    mask-image: linear-gradient(to right,
            transparent 0%,
            #000 8%,
            #000 90%,
            transparent 100%);
    -webkit-mask-image: linear-gradient(to right,
            transparent 0%,
            #000 8%,
            #000 90%,
            transparent 100%);
}

/* Oculta la barra de scroll en Chrome/Safari/Edge */
.tabs-list::-webkit-scrollbar {
    display: none;
}

/* Estilo de cada botón de mes */
.tab-btn {
    flex: 1 0 auto;
    padding: 0.55rem 0.85rem;
    border-radius: 999px;
    /* Forma de píldora */
    border: 1px solid rgba(255, 215, 247, 0.22);
    background: transparent;
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.85rem;
    cursor: pointer;
    white-space: nowrap;
    /* Evita que "Jan 2027" se parta en dos líneas */
    transition: all 0.2s ease;
}

/* Estilo cuando el mes está seleccionado o al pasar el mouse */
.tab-btn.active,
.tab-btn:hover {
    background: #ffd7f7;
    color: #330833;
    border-color: #ffd7f7;
    font-weight: 500;
}

/* Botones circulares de las flechas ← y → */
.arrow-btn {
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    /* Impide que se aplasten en móvil */
    border-radius: 50%;
    border: 1px solid rgba(255, 215, 247, 0.35);
    background: rgba(255, 215, 247, 0.08);
    color: #ffd7f7;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.2s ease;
    justify-items: center;
}

.arrow-btn:hover {
    background: #ffd7f7;
    color: #330833;
}

/* Área con scroll vertical donde se listan los conciertos */
.modal-body {
    padding: 1.25rem 1.75rem 1.75rem;
    overflow-y: auto;
    /* Si hay muchos conciertos (ej. marzo), solo esta parte hace scroll */
}

/* Encabezado interno con el nombre del mes y el contador de fechas */
.month-heading {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 1rem;
}

.month-heading h3 {
    font-size: 1.15rem;
    color: #ffffff;
    font-weight: 500;
}

.month-heading span {
    font-size: 0.85rem;
    color: rgba(255, 215, 247, 0.75);
}

/* Lista vertical de conciertos */
.events-list {
    list-style: none;
    /* Quita los puntitos por defecto de <ul> */
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

/* Cada fila de concierto: usa CSS Grid en 3 columnas:
   165px para la fecha | 1fr (resto) para sala/ciudad | auto para "with ..." */
.event-row {
    display: grid;
    grid-template-columns: 165px 1fr auto;
    gap: 0.75rem 1.25rem;
    align-items: center;
    padding: 0.95rem 1.1rem;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 215, 247, 0.12);
}

.event-date {
    font-weight: 500;
    color: #ffd7f7;
    font-size: 0.92rem;
}

.event-details {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
}

.event-venue {
    color: #ffffff;
    font-size: 0.98rem;
    font-weight: 500;
}

.event-location {
    color: rgba(255, 255, 255, 0.72);
    font-size: 0.86rem;
}

.event-artist {
    font-size: 0.85rem;
    color: #ff74fb;
    text-align: right;
    font-style: italic;
}

/* Clases automáticas de Vue <Transition name="modal-fade"> */
.modal-fade-enter-active,
.modal-fade-leave-active {
    transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
    opacity: 0;
}

/* Diseño responsive para móviles: apila fecha, lugar y artista en 1 sola columna */
@media (max-width: 680px) {

    .modal-title {
        flex-wrap: wrap;
        white-space: normal;
        gap: 0.35rem 0.75rem;
    }

    .title-end {
        padding-top: 0.25rem;
    }

    .event-row {
        grid-template-columns: 1fr;
        gap: 0.35rem;
    }

    .event-artist {
        text-align: left;
    }

    .tab-btn {
        font-size: 0.78rem;
        padding: 0.45rem 0.75rem;
    }

    .download-text-desktop {
        display: none;
    }

    .download-text-mobile {
        display: inline;
    }

    .download-pdf-link {
        font-size: 0.74rem;
        padding: 0.25rem 0.6rem;
    }
}
</style>
