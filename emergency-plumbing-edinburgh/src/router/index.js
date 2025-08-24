import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import EmergencyPlumbingView from '../views/EmergencyPlumbingView.vue'
import BlogView from '../views/BlogView.vue'
import ArticleView from '../views/ArticleView.vue'
import ContactView from '../views/ContactView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: { title: 'Emergency Plumbing Edinburgh - 24/7 Professional Plumbers' }
  },
  {
    path: '/emergency-plumbing',
    name: 'Services',
    component: EmergencyPlumbingView,
    meta: { title: 'Emergency Plumbing Services - Edinburgh' }
  },
  {
    path: '/blog',
    name: 'Blog',
    component: BlogView,
    meta: { title: 'Plumbing Tips & News - Edinburgh Emergency Plumbers' }
  },
  {
    path: '/blog/:id',
    name: 'Article',
    component: ArticleView,
    meta: { title: 'Article - Emergency Plumbing Edinburgh' }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: ContactView,
    meta: { title: 'Contact Us - Emergency Plumbing Edinburgh' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Update page title on route change
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Emergency Plumbing Edinburgh'
  next()
})

export default router