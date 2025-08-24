<template>
  <nav v-if="breadcrumbs.length > 1" class="bg-gradient-to-r from-primary/10 to-blue-600/10 py-4">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <ol class="flex items-center space-x-2 text-sm">
        <li v-for="(breadcrumb, index) in breadcrumbs" :key="index" class="flex items-center">
          <router-link
            v-if="index < breadcrumbs.length - 1"
            :to="breadcrumb.path"
            class="text-primary hover:text-blue-600 font-medium transition-colors duration-200 flex items-center space-x-1"
          >
            <font-awesome-icon :icon="['fas', breadcrumb.icon]" class="w-4 h-4" />
            <span>{{ breadcrumb.name }}</span>
          </router-link>
          <span
            v-else
            class="text-neutral font-semibold flex items-center space-x-1"
          >
            <font-awesome-icon :icon="['fas', breadcrumb.icon]" class="w-4 h-4" />
            <span>{{ breadcrumb.name }}</span>
          </span>
          
          <font-awesome-icon 
            v-if="index < breadcrumbs.length - 1"
            :icon="['fas', 'chevron-right']" 
            class="w-3 h-3 text-gray-400 mx-2" 
          />
        </li>
      </ol>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Breadcrumb',
  computed: {
    breadcrumbs() {
      const route = this.$route
      const breadcrumbs = []
      
      // Always start with Home
      breadcrumbs.push({
        name: 'Home',
        path: '/',
        icon: 'home'
      })
      
      // Add current route if not home
      if (route.path !== '/') {
        const routeMap = {
          '/emergency-plumbing': { name: 'Emergency Services', icon: 'wrench' },
          '/blog': { name: 'Blog', icon: 'blog' },
          '/contact': { name: 'Contact', icon: 'envelope' }
        }
        
        // Handle blog articles
        if (route.path.startsWith('/blog/')) {
          breadcrumbs.push({
            name: 'Blog',
            path: '/blog',
            icon: 'blog'
          })
          
          breadcrumbs.push({
            name: route.meta.articleTitle || 'Article',
            path: route.path,
            icon: 'blog'
          })
        } else if (routeMap[route.path]) {
          breadcrumbs.push({
            name: routeMap[route.path].name,
            path: route.path,
            icon: routeMap[route.path].icon
          })
        }
      }
      
      return breadcrumbs
    }
  }
}
</script>