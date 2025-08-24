<template>
  <div class="contact">
    <Breadcrumb />
    
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary to-blue-600 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p class="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Get in touch with Edinburgh's trusted emergency plumbing experts
          </p>
        </div>
      </div>
    </section>

    <!-- Emergency Contact Section -->
    <section class="py-16 bg-red-600 text-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <font-awesome-icon :icon="['fas', 'phone']" class="text-6xl mb-6 animate-pulse" />
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Emergency Plumbing Hotline
        </h2>
        <p class="text-xl mb-8">
          Available 24/7 • 30-Minute Response • No Call-Out Fee
        </p>
        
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

    <!-- Contact Information -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Details -->
          <div>
            <h2 class="text-3xl font-bold text-neutral mb-8">Get In Touch</h2>
            
            <div class="space-y-6">
              <!-- Phone -->
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-full flex-shrink-0">
                  <font-awesome-icon :icon="['fas', 'phone']" class="text-white" />
                </div>
                <div>
                  <h3 class="text-xl font-bold text-neutral mb-2">Emergency Hotline</h3>
                  <p class="text-gray-600 mb-2">Available 24 hours a day, 7 days a week</p>
                  <a 
                    href="tel:07428693250"
                    class="text-primary hover:text-blue-600 font-bold text-lg"
                  >
                    07428 693250
                  </a>
                </div>
              </div>

              <!-- Service Areas -->
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-full flex-shrink-0">
                  <font-awesome-icon :icon="['fas', 'wrench']" class="text-white" />
                </div>
                <div>
                  <h3 class="text-xl font-bold text-neutral mb-2">Service Areas</h3>
                  <p class="text-gray-600 mb-2">Emergency plumbing services across Edinburgh and surrounding areas</p>
                  <ul class="text-gray-600 space-y-1">
                    <li>• Edinburgh City Centre</li>
                    <li>• Leith & Portobello</li>
                    <li>• Morningside & Bruntsfield</li>
                    <li>• Newtown & Stockbridge</li>
                    <li>• Corstorphine & Murrayfield</li>
                    <li>• And surrounding areas</li>
                  </ul>
                </div>
              </div>

              <!-- Response Time -->
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-full flex-shrink-0">
                  <font-awesome-icon :icon="['fas', 'clock']" class="text-white" />
                </div>
                <div>
                  <h3 class="text-xl font-bold text-neutral mb-2">Response Time</h3>
                  <p class="text-gray-600 mb-2">Fast emergency response across Edinburgh</p>
                  <ul class="text-gray-600 space-y-1">
                    <li>• Emergency callouts: 30 minutes average</li>
                    <li>• Same-day non-emergency repairs</li>
                    <li>• Weekend and evening availability</li>
                  </ul>
                </div>
              </div>

              <!-- Certifications -->
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-full flex-shrink-0">
                  <font-awesome-icon :icon="['fas', 'shield']" class="text-white" />
                </div>
                <div>
                  <h3 class="text-xl font-bold text-neutral mb-2">Certifications</h3>
                  <p class="text-gray-600 mb-2">Qualified and insured for your peace of mind</p>
                  <ul class="text-gray-600 space-y-1">
                    <li>• Gas Safe Registered Engineers</li>
                    <li>• Fully Insured & Bonded</li>
                    <li>• City & Guilds Qualified</li>
                    <li>• 10+ Years Experience</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- Services Overview -->
          <div>
            <h2 class="text-3xl font-bold text-neutral mb-8">Our Services</h2>
            
            <div class="bg-gradient-to-br from-primary/5 to-blue-600/5 p-8 rounded-xl">
              <h3 class="text-xl font-bold text-neutral mb-6">Emergency Plumbing Services</h3>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-3">
                  <div class="flex items-center space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500" />
                    <span class="text-gray-700">Burst Pipe Repairs</span>
                  </div>
                  <div class="flex items-center space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500" />
                    <span class="text-gray-700">Drain Unblocking</span>
                  </div>
                  <div class="flex items-center space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500" />
                    <span class="text-gray-700">Boiler Breakdowns</span>
                  </div>
                  <div class="flex items-center space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500" />
                    <span class="text-gray-700">Toilet Repairs</span>
                  </div>
                </div>
                
                <div class="space-y-3">
                  <div class="flex items-center space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500" />
                    <span class="text-gray-700">Central Heating</span>
                  </div>
                  <div class="flex items-center space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500" />
                    <span class="text-gray-700">Water Heater Repair</span>
                  </div>
                  <div class="flex items-center space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500" />
                    <span class="text-gray-700">Leak Detection</span>
                  </div>
                  <div class="flex items-center space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500" />
                    <span class="text-gray-700">Gas Safety Checks</span>
                  </div>
                </div>
              </div>

              <div class="mt-8 p-6 bg-white rounded-lg border border-primary/20">
                <h4 class="font-bold text-neutral mb-2">Why Choose Us?</h4>
                <ul class="text-sm text-gray-600 space-y-1">
                  <li>✓ 24/7 Emergency Service</li>
                  <li>✓ 30-Minute Response Time</li>
                  <li>✓ No Call-Out Fees</li>
                  <li>✓ Fixed Price Quotes</li>
                  <li>✓ 12-Month Guarantee</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="py-20 bg-background">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-neutral mb-4">Service Coverage Area</h2>
          <p class="text-xl text-gray-600">Emergency plumbing services across Edinburgh and surrounding areas</p>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="text-center">
              <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-full mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'wrench']" class="text-2xl text-white" />
              </div>
              <h3 class="text-lg font-bold text-neutral mb-2">City Centre</h3>
              <p class="text-gray-600 text-sm">Royal Mile, Princes Street, Grassmarket and surrounding areas</p>
            </div>

            <div class="text-center">
              <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-full mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'wrench']" class="text-2xl text-white" />
              </div>
              <h3 class="text-lg font-bold text-neutral mb-2">North Edinburgh</h3>
              <p class="text-gray-600 text-sm">Leith, Portobello, Trinity, Granton and nearby areas</p>
            </div>

            <div class="text-center">
              <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-full mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'wrench']" class="text-2xl text-white" />
              </div>
              <h3 class="text-lg font-bold text-neutral mb-2">South Edinburgh</h3>
              <p class="text-gray-600 text-sm">Morningside, Bruntsfield, Marchmont and local areas</p>
            </div>
          </div>

          <div class="text-center mt-8 p-6 bg-gradient-to-r from-primary/10 to-blue-600/10 rounded-lg">
            <p class="text-lg font-semibold text-neutral mb-2">Not sure if we cover your area?</p>
            <p class="text-gray-600 mb-4">Call us to confirm - we serve most of Edinburgh and surrounding areas</p>
            <a 
              href="tel:07428693250"
              class="btn-primary inline-flex items-center space-x-2"
            >
              <font-awesome-icon :icon="['fas', 'phone']" />
              <span>Call 07428 693250</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Breadcrumb from '../components/Breadcrumb.vue'

export default {
  name: 'ContactView',
  components: {
    Breadcrumb
  }
}
</script>