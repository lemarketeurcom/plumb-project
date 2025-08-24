<template>
  <!-- Desktop Sticky Help Card -->
  <div class="hidden lg:block fixed right-6 top-1/2 transform -translate-y-1/2 z-30">
    <div class="bg-gradient-to-br from-primary to-blue-600 text-white p-6 rounded-xl shadow-2xl max-w-xs card-hover">
      <div class="text-center">
        <font-awesome-icon :icon="['fas', 'phone']" class="text-4xl mb-4 animate-pulse" />
        <h3 class="text-lg font-bold mb-2">Need Help?</h3>
        <p class="text-sm mb-4 opacity-90">Call us now for immediate assistance</p>
        <a 
          href="tel:07428693250"
          class="block bg-white text-primary font-bold py-3 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
        >
          07428 693250
        </a>
        <a 
          href="https://wa.me/447428693250"
          target="_blank"
          class="block mt-3 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <font-awesome-icon :icon="['fas', 'envelope']" class="mr-2" />
          WhatsApp us
        </a>
      </div>
    </div>
  </div>

  <!-- Mobile Sticky Help Card -->
  <div class="lg:hidden fixed bottom-4 left-4 right-4 z-30">
    <div class="bg-gradient-to-r from-primary to-blue-600 text-white p-4 rounded-xl shadow-2xl">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <font-awesome-icon :icon="['fas', 'phone']" class="text-2xl animate-pulse" />
          <div>
            <p class="font-bold text-sm">Emergency Help</p>
            <p class="text-xs opacity-90">24/7 Available</p>
          </div>
        </div>
        <div class="flex space-x-2">
          <a 
            href="tel:07428693250"
            class="bg-white text-primary font-bold py-2 px-4 rounded-lg text-sm hover:bg-gray-100 transition-all duration-300"
          >
            Call Now
          </a>
          <a 
            href="https://wa.me/447428693250"
            target="_blank"
            class="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-3 rounded-lg text-sm transition-all duration-300"
          >
            <font-awesome-icon :icon="['fas', 'envelope']" />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StickyHelpCard'
}
</script>