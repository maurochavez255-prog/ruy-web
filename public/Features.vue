<script setup>
import imgRefugio from '../assets/icons/health_and_safety.svg'
import imgVoluntario from '../assets/icons/volunteer_activism.svg'
import imgMegafono from '../assets/icons/campaign.svg'

// Array con la información.
console.log(imgMegafono, 'img')
const icons = [
  imgRefugio,
  imgVoluntario,
  imgMegafono
]
const valores = [
  {
    id: 1,
    titulo: 'Refugio y Cuidado',
    descripcion:
      'Brindamos hogares seguros y atención médica de calidad a cada animal que cruza nuestras puertas.',
  },
  {
    id: 2,
    titulo: 'Amor Comunitario',
    descripcion:
      'Conectamos mascotas con sus humanos ideales mediante un proceso de adopción cuidadoso y compasivo.',
  },
  {
    id: 3,
    titulo: 'Voces por las Huellas',
    descripcion:
      'Abogamos por los derechos de los animales y educamos a la comunidad sobre la tenencia responsable.',
  },
]
</script>

<template>
  <section class="py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
    <!-- Usamos v-for para recorrer la lista de valores -->
    <div
      v-for="item in valores"
      :key="item.id"
      class="bg-white p-6 rounded-[2.5rem] border border-surface-variant/30 flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-all duration-300 group"
    >
      <!-- Contenedor del Icono -->
      <div
        class="w-16 h-16 bg-primary-container/20 rounded-full flex items-center justify-center mb-6"
      >
        <img :src="icons[item.id-1]" class="w-10 h-10 object-contain" alt="Icono" />
      </div>
      <h3 class="text-2xl font-titles font-bold mb-4 text-on-surface">
        {{ item.titulo }}
      </h3>

      <p class="text-on-surface-variant font-body leading-relaxed">
        {{ item.descripcion }}
      </p>
    </div>
  </section>
</template>
