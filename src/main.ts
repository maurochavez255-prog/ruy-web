import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())

// Lógica para capturar la ruta del 404.html
const queryParams = new URLSearchParams(window.location.search)
const p = queryParams.get('p')
if (p) {
  // Decodifica la ruta y reemplaza el operador de escape si lo hubiera
  const decodedPath = p.replace(/~and~/g, '&')
  router.replace(decodedPath)
}

app.use(router)

app.mount('#app')
