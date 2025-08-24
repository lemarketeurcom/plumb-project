<template>
  <nav class="bg-white shadow-lg sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <router-link to="/" class="flex items-center">
            <font-awesome-icon :icon="['fas', 'wrench']" class="h-8 w-8 text-primary mr-2" />
            <span class="text-xl font-bold text-gradient">Emergency Plumbing Edinburgh</span>
          </router-link>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-4">
            <router-link
              v-for="item in menuItems"
              :key="item.name"
              :to="item.path"
              class="nav-link-enhanced flex items-center space-x-2 text-neutral hover:text-primary"
              :class="{ 'text-primary font-semibold': $route.path === item.path }"
            >
              <font-awesome-icon :icon="['fas', item.icon]" class="w-4 h-4" />
              <span>{{ item.name }}</span>
            </router-link>
          </div>
        </div>

        <!-- Emergency Phone (Desktop) -->
        <div class="hidden md:block">
          <a 
            href="tel:07428693250"
            class="btn-primary flex items-center space-x-2"
          >
            <font-awesome-icon :icon="['fas', 'phone']" class="w-4 h-4" />
            <span>07428 693250</span>
          </a>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button
            @click="toggleMobileMenu"
            class="p-2 rounded-md text-neutral hover:text-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <font-awesome-icon 
              :icon="['fas', mobileMenuOpen ? 'times' : 'bars']" 
              class="h-6 w-6" 
            />
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Menu -->
      <div v-show="mobileMenuOpen" class="md:hidden">
        <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gradient-to-r from-primary/5 to-blue-600/5 rounded-lg mt-2">
          <router-link
            v-for="item in menuItems"
            :key="item.name"
            :to="item.path"
            @click="closeMobileMenu"
            class="nav-link-enhanced flex items-center space-x-3 text-neutral hover:text-primary block px-3 py-2 rounded-md text-base font-medium"
            :class="{ 'text-primary font-semibold bg-primary/10': $route.path === item.path }"
          >
            <font-awesome-icon :icon="['fas', item.icon]" class="w-5 h-5" />
            <span>{{ item.name }}</span>
          </router-link>
          
          <!-- Mobile Emergency Phone -->
          <a 
            href="tel:07428693250"
            class="btn-primary flex items-center justify-center space-x-2 mt-4 w-full"
            @click="closeMobileMenu"
          >
            <font-awesome-icon :icon="['fas', 'phone']" class="w-4 h-4" />
            <span>Emergency: 07428 693250</span>
          </a>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      mobileMenuOpen: false,
      menuItems: [
        { name: 'Home', path: '/', icon: 'home' },
        { name: 'Services', path: '/emergency-plumbing', icon: 'wrench' },
        { name: 'Blog', path: '/blog', icon: 'blog' },
        { name: 'Contact', path: '/contact', icon: 'envelope' }
      ]
    }
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    closeMobileMenu() {
      this.mobileMenuOpen = false
    }
  },
  mounted() {
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.$el.contains(e.target)) {
        this.mobileMenuOpen = false
      }
    })
  }
}
</script>