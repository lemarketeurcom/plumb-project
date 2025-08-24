<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-primary via-blue-600 to-blue-800 text-white py-20 overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            Emergency Plumbing
            <span class="block text-secondary">Edinburgh</span>
          </h1>
          <p class="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            24/7 Professional Plumbing Services • Gas Safe Registered • 30-Minute Response Time
          </p>
          
          <!-- Emergency CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a 
              href="tel:07428693250"
              class="btn-secondary text-lg px-8 py-4 flex items-center space-x-3"
            >
              <font-awesome-icon :icon="['fas', 'phone']" class="text-xl animate-pulse" />
              <span>Call Now: 07428 693250</span>
            </a>
            <router-link 
              to="/emergency-plumbing"
              class="bg-white text-primary hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center space-x-2"
            >
              <font-awesome-icon :icon="['fas', 'wrench']" />
              <span>Our Services</span>
            </router-link>
          </div>

          <!-- Trust Indicators -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div class="flex items-center justify-center space-x-2">
              <font-awesome-icon :icon="['fas', 'clock']" class="text-secondary text-xl" />
              <span>24/7 Emergency Service</span>
            </div>
            <div class="flex items-center justify-center space-x-2">
              <font-awesome-icon :icon="['fas', 'shield']" class="text-secondary text-xl" />
              <span>Gas Safe Registered</span>
            </div>
            <div class="flex items-center justify-center space-x-2">
              <font-awesome-icon :icon="['fas', 'users']" class="text-secondary text-xl" />
              <span>Fully Insured</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-neutral mb-4">
            Emergency Plumbing Services
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional plumbing solutions available 24/7 across Edinburgh. No call-out fees for emergency repairs.
          </p>
        </div>

        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard 
            v-for="service in services"
            :key="service.id"
            :service="service"
            background-image="/api/placeholder/400/300"
          />
        </div>

        <!-- Call to Action -->
        <div class="text-center mt-12">
          <a 
            href="tel:07428693250"
            class="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-3"
          >
            <font-awesome-icon :icon="['fas', 'phone']" />
            <span>Get Emergency Help: 07428 693250</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="py-20 bg-background">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-neutral mb-4">
            Why Choose Emergency Plumbing Edinburgh?
          </h2>
          <p class="text-xl text-gray-600">
            Trusted by thousands of Edinburgh residents for reliable emergency plumbing services
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="reason in whyChooseUs"
            :key="reason.title"
            class="bg-white p-6 rounded-xl shadow-lg card-hover text-center"
          >
            <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-full mb-4 mx-auto">
              <font-awesome-icon :icon="['fas', reason.icon]" class="text-2xl text-white" />
            </div>
            <h3 class="text-xl font-bold text-neutral mb-3">{{ reason.title }}</h3>
            <p class="text-gray-600">{{ reason.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Emergency Contact Section -->
    <section class="py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="mb-8">
          <font-awesome-icon :icon="['fas', 'phone']" class="text-6xl mb-6 animate-pulse" />
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            Plumbing Emergency?
          </h2>
          <p class="text-xl mb-8 max-w-2xl mx-auto">
            Don't wait! Call our emergency hotline now for immediate assistance. Our certified plumbers are standing by 24/7.
          </p>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="tel:07428693250"
            class="bg-white text-red-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-xl transform transition-all duration-300 hover:scale-105 flex items-center space-x-3"
          >
            <font-awesome-icon :icon="['fas', 'phone']" />
            <span>07428 693250</span>
          </a>
          <a 
            href="https://wa.me/447428693250"
            target="_blank"
            class="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-xl transform transition-all duration-300 hover:scale-105 flex items-center space-x-3"
          >
            <font-awesome-icon :icon="['fas', 'envelope']" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import ServiceCard from '../components/ServiceCard.vue'
import { services, whyChooseUs } from '../data/services.js'

export default {
  name: 'HomeView',
  components: {
    ServiceCard
  },
  data() {
    return {
      services: services.slice(0, 6), // Show first 6 services on home page
      whyChooseUs
    }
  }
}
</script>