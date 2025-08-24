<template>
  <div class="card-hover bg-white rounded-xl shadow-lg overflow-hidden relative">
    <!-- Background Image Overlay -->
    <div 
      v-if="backgroundImage"
      class="absolute inset-0 bg-image-cover opacity-10"
      :style="{ backgroundImage: `url(${backgroundImage})` }"
    ></div>
    
    <!-- Content -->
    <div class="relative p-6">
      <!-- Service Icon -->
      <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-full mb-4 mx-auto">
        <font-awesome-icon :icon="['fas', service.icon]" class="text-2xl text-white" />
      </div>
      
      <!-- Service Title -->
      <h3 class="text-xl font-bold text-neutral text-center mb-3">{{ service.title }}</h3>
      
      <!-- Service Description -->
      <p class="text-gray-600 text-center mb-4 line-clamp-3">{{ service.description }}</p>
      
      <!-- Features List -->
      <ul class="space-y-2 mb-6">
        <li 
          v-for="feature in service.features" 
          :key="feature"
          class="flex items-center text-sm text-gray-700"
        >
          <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2 flex-shrink-0" />
          <span>{{ feature }}</span>
        </li>
      </ul>
      
      <!-- Price and CTA -->
      <div class="text-center border-t pt-4">
        <p class="text-lg font-bold text-primary mb-3">{{ service.price }}</p>
        <a 
          href="tel:07428693250"
          class="btn-primary w-full inline-flex items-center justify-center space-x-2"
        >
          <font-awesome-icon :icon="['fas', 'phone']" class="w-4 h-4" />
          <span>Call Now</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ServiceCard',
  props: {
    service: {
      type: Object,
      required: true
    },
    backgroundImage: {
      type: String,
      default: null
    }
  }
}
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>