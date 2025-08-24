<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <Navbar />
    <main class="min-h-screen pb-20">
      <router-view />
    </main>
    <Footer />
    <StickyHelpCard />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import StickyHelpCard from './components/StickyHelpCard.vue'

export default {
  name: 'App',
  components: {
    Navbar,
    Footer,
    StickyHelpCard
  }
}
</script>

<style>
#app {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>