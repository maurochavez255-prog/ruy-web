import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: MainLayout, // Este es el componente que envuelve a todo
      children: [
        {
          path: '',
          name: 'HOME',
          component: () => import('../views/HomeView.vue'),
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
      ],
      /*{
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },*/
    },
  ],
})

export default router
