import { createRouter, createWebHistory } from 'vue-router'
import Accueil from '@/views/Home.vue';
import About from '@/views/About.vue';
import Blog from '@/views/Blog.vue';
import Contact from '@/views/Contact.vue';
import Services from '@/views/Services.vue';
const routes = [
  {
    path: '/',
    component: Accueil
  },
  {
    path: '/about',
    component: About
  },
  {
    path: '/services',
    component: Services
  },
  {
    path: '/blog',
    component: Blog
  },
  {
    path: '/contact',
    component: Contact
  }
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router;
