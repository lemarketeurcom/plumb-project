<template>
  <div class="emergency-plumbing">
    <Breadcrumb />
    
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-red-600 to-red-700 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">
            Emergency Plumbing Services
          </h1>
          <p class="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            24/7 Emergency Response • Gas Safe Registered • 30-Minute Arrival
          </p>
          <a 
            href="tel:07428693250"
            class="btn-secondary text-lg px-8 py-4 inline-flex items-center space-x-3"
          >
            <font-awesome-icon :icon="['fas', 'phone']" class="animate-pulse" />
            <span>Emergency Hotline: 07428 693250</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Emergency Process Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-neutral mb-4">
            Our Emergency Response Process
          </h2>
          <p class="text-xl text-gray-600">
            Fast, professional service when you need it most
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div 
            v-for="step in processSteps"
            :key="step.step"
            class="text-center"
          >
            <div class="relative mb-6">
              <div class="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-blue-600 rounded-full mx-auto mb-4">
                <font-awesome-icon :icon="['fas', step.icon]" class="text-3xl text-white" />
              </div>
              <div class="absolute -top-2 -right-2 bg-secondary text-neutral font-bold text-lg rounded-full w-8 h-8 flex items-center justify-center">
                {{ step.step }}
              </div>
            </div>
            <h3 class="text-xl font-bold text-neutral mb-3">{{ step.title }}</h3>
            <p class="text-gray-600">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="py-20 bg-background">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-neutral mb-4">
            Complete Emergency Plumbing Services
          </h2>
          <p class="text-xl text-gray-600">
            Professional solutions for all your plumbing emergencies
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard 
            v-for="service in services"
            :key="service.id"
            :service="service"
            background-image="/api/placeholder/400/300"
          />
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-neutral mb-4">
            Why Choose Our Emergency Service?
          </h2>
          <p class="text-xl text-gray-600">
            Trusted by Edinburgh residents for over a decade
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="reason in whyChooseUs"
            :key="reason.title"
            class="bg-gradient-to-br from-primary/5 to-blue-600/5 p-8 rounded-xl card-hover"
          >
            <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-full mb-6">
              <font-awesome-icon :icon="['fas', reason.icon]" class="text-2xl text-white" />
            </div>
            <h3 class="text-xl font-bold text-neutral mb-4">{{ reason.title }}</h3>
            <p class="text-gray-600">{{ reason.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Emergency CTA Section -->
    <section class="py-20 bg-gradient-to-r from-primary to-blue-600 text-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          Don't Let Plumbing Problems Get Worse
        </h2>
        <p class="text-xl mb-8">
          Every minute counts in a plumbing emergency. Our certified engineers are ready to help you right now.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white/10 p-6 rounded-lg">
            <font-awesome-icon :icon="['fas', 'clock']" class="text-3xl mb-3 text-secondary" />
            <h3 class="font-bold text-lg mb-2">30-Minute Response</h3>
            <p class="text-sm opacity-90">We'll be at your property fast</p>
          </div>
          <div class="bg-white/10 p-6 rounded-lg">
            <font-awesome-icon :icon="['fas', 'shield']" class="text-3xl mb-3 text-secondary" />
            <h3 class="font-bold text-lg mb-2">Gas Safe Certified</h3>
            <p class="text-sm opacity-90">Qualified and insured engineers</p>
          </div>
          <div class="bg-white/10 p-6 rounded-lg">
            <font-awesome-icon :icon="['fas', 'check-circle']" class="text-3xl mb-3 text-secondary" />
            <h3 class="font-bold text-lg mb-2">Fixed Price Quote</h3>
            <p class="text-sm opacity-90">No hidden costs or surprises</p>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="tel:07428693250"
            class="bg-secondary hover:bg-yellow-500 text-neutral font-bold py-4 px-8 rounded-lg text-xl transform transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
          >
            <font-awesome-icon :icon="['fas', 'phone']" />
            <span>Call Now: 07428 693250</span>
          </a>
          <a 
            href="https://wa.me/447428693250"
            target="_blank"
            class="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-xl transform transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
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
import Breadcrumb from '../components/Breadcrumb.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { services, processSteps, whyChooseUs } from '../data/services.js'

export default {
  name: 'EmergencyPlumbingView',
  components: {
    Breadcrumb,
    ServiceCard
  },
  data() {
    return {
      services,
      processSteps,
      whyChooseUs
    }
  }
}
</script>