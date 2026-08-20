import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())

// Lógica para capturar la ruta del 404.html
const p = new URLSearchParams(window.location.search).get('p')
if (p) {
  router.replace(p)
}

app.use(router)

app.mount('#app')
