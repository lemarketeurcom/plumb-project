<template>
  <footer class="bg-neutral text-white relative z-10 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div class="md:col-span-2">
          <div class="flex items-center mb-4">
            <font-awesome-icon :icon="['fas', 'wrench']" class="h-8 w-8 text-primary mr-3" />
            <h3 class="text-xl font-bold">Emergency Plumbing Edinburgh</h3>
          </div>
          <p class="text-gray-300 mb-4">
            Professional emergency plumbing services across Edinburgh. Gas Safe registered engineers available 24/7 for all your plumbing emergencies.
          </p>
          <div class="flex items-center space-x-4">
            <div class="flex items-center">
              <font-awesome-icon :icon="['fas', 'shield']" class="text-green-400 mr-2" />
              <span class="text-sm">Gas Safe Registered</span>
            </div>
            <div class="flex items-center">
              <font-awesome-icon :icon="['fas', 'star']" class="text-secondary mr-2" />
              <span class="text-sm">Fully Insured</span>
            </div>
          </div>
        </div>

        <!-- Emergency Contact -->
        <div>
          <h4 class="text-lg font-semibold mb-4 text-secondary">Emergency Contact</h4>
          <div class="space-y-3">
            <a 
              href="tel:07428693250"
              class="flex items-center text-gray-300 hover:text-white transition-colors duration-200"
            >
              <font-awesome-icon :icon="['fas', 'phone']" class="mr-3 text-primary" />
              <span>07428 693250</span>
            </a>
            <div class="flex items-center text-gray-300">
              <font-awesome-icon :icon="['fas', 'clock']" class="mr-3 text-primary" />
              <span>24/7 Emergency Service</span>
            </div>
            <div class="flex items-center text-gray-300">
              <font-awesome-icon :icon="['fas', 'clock']" class="mr-3 text-primary" />
              <span>30-Minute Response</span>
            </div>
          </div>
        </div>

        <!-- Service Areas -->
        <div>
          <h4 class="text-lg font-semibold mb-4 text-secondary">Service Areas</h4>
          <ul class="space-y-2 text-gray-300">
            <li>Edinburgh City Centre</li>
            <li>Leith</li>
            <li>Morningside</li>
            <li>Newtown</li>
            <li>Stockbridge</li>
            <li>Bruntsfield</li>
            <li>And surrounding areas</li>
          </ul>
        </div>
      </div>

      <!-- Bottom Section -->
      <div class="border-t border-gray-700 mt-8 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <div class="text-gray-400 text-sm mb-4 md:mb-0">
            © {{ currentYear }} Emergency Plumbing Edinburgh. All rights reserved.
          </div>
          <div class="flex space-x-6 text-sm text-gray-400">
            <router-link to="/" class="hover:text-white transition-colors duration-200">Privacy Policy</router-link>
            <router-link to="/" class="hover:text-white transition-colors duration-200">Terms of Service</router-link>
            <router-link to="/contact" class="hover:text-white transition-colors duration-200">Contact</router-link>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  computed: {
    currentYear() {
      return new Date().getFullYear()
    }
  }
}
</script>