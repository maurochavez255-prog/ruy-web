import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'HOME',
      component: HomeView,
    },

    {
      path: '/Discography',
      name: 'DISCOGRAPHY',
      component: () => import('../views/DiscographyView.vue'),
    },

    {
      path: '/Media',
      name: 'MEDIA',
      component: () => import('../views/MediaView.vue'),
    },

    {
      path: '/Bio',
      name: 'BIO',
      component: () => import('../views/BioView.vue'),
    },

    {
      path: '/Press',
      name: 'PRESS',
      component: () => import('../views/PressView.vue'),
    },

    {
      path: '/Workshop',
      name: 'WORKSHOP',
      component: () => import('../views/WorkshopView.vue'),
    },

    /*{
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },*/
  ],
})

export default router
