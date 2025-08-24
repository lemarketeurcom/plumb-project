<template>
  <div class="blog">
    <Breadcrumb />
    
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary to-blue-600 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">
            Plumbing Tips & News
          </h1>
          <p class="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Expert advice and industry insights from Edinburgh's trusted emergency plumbers
          </p>
        </div>
      </div>
    </section>

    <!-- Blog Content -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <!-- Main Content -->
          <div class="lg:col-span-3">
            <!-- Featured Post -->
            <div v-if="featuredPost" class="mb-16">
              <h2 class="text-2xl font-bold text-neutral mb-8 border-b-2 border-primary pb-2">
                Featured Article
              </h2>
              <article class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <img 
                  :src="featuredPost.image" 
                  :alt="featuredPost.title"
                  class="w-full h-64 object-cover"
                />
                <div class="p-8">
                  <div class="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <span class="bg-primary text-white px-3 py-1 rounded-full">{{ featuredPost.category }}</span>
                    <span>{{ formatDate(featuredPost.date) }}</span>
                    <span>by {{ featuredPost.author }}</span>
                  </div>
                  <h3 class="text-2xl font-bold text-neutral mb-4">
                    <router-link 
                      :to="`/blog/${featuredPost.id}`"
                      class="hover:text-primary transition-colors duration-200"
                    >
                      {{ featuredPost.title }}
                    </router-link>
                  </h3>
                  <p class="text-gray-600 mb-6">{{ featuredPost.excerpt }}</p>
                  <div class="flex justify-between items-center">
                    <router-link 
                      :to="`/blog/${featuredPost.id}`"
                      class="btn-primary inline-flex items-center space-x-2"
                    >
                      <span>Read More</span>
                      <font-awesome-icon :icon="['fas', 'chevron-right']" />
                    </router-link>
                    <div class="text-sm text-gray-500">
                      <strong>Emergency Help: 
                        <a href="tel:07428693250" class="text-primary hover:underline">07428 693250</a>
                      </strong>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <!-- Recent Posts Grid -->
            <div>
              <h2 class="text-2xl font-bold text-neutral mb-8 border-b-2 border-primary pb-2">
                Recent Articles
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <article 
                  v-for="post in recentPosts"
                  :key="post.id"
                  class="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
                >
                  <img 
                    :src="post.image" 
                    :alt="post.title"
                    class="w-full h-48 object-cover"
                  />
                  <div class="p-6">
                    <div class="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <span class="bg-primary/10 text-primary px-2 py-1 rounded text-xs">{{ post.category }}</span>
                      <span>{{ formatDate(post.date) }}</span>
                    </div>
                    <h3 class="text-xl font-bold text-neutral mb-3 line-clamp-2">
                      <router-link 
                        :to="`/blog/${post.id}`"
                        class="hover:text-primary transition-colors duration-200"
                      >
                        {{ post.title }}
                      </router-link>
                    </h3>
                    <p class="text-gray-600 mb-4 line-clamp-3">{{ post.excerpt }}</p>
                    <div class="flex justify-between items-center">
                      <router-link 
                        :to="`/blog/${post.id}`"
                        class="text-primary hover:text-blue-600 font-semibold flex items-center space-x-1"
                      >
                        <span>Read More</span>
                        <font-awesome-icon :icon="['fas', 'chevron-right']" class="text-xs" />
                      </router-link>
                      <span class="text-xs text-gray-400">{{ post.author }}</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="lg:col-span-1">
            <div class="sticky top-24 space-y-8">
              <!-- Emergency Contact Card -->
              <div class="bg-gradient-to-br from-red-600 to-red-700 text-white p-6 rounded-xl shadow-lg">
                <div class="text-center">
                  <font-awesome-icon :icon="['fas', 'phone']" class="text-3xl mb-4 animate-pulse" />
                  <h3 class="text-lg font-bold mb-2">Plumbing Emergency?</h3>
                  <p class="text-sm mb-4 opacity-90">Don't wait - call us now!</p>
                  <a 
                    href="tel:07428693250"
                    class="block bg-white text-red-600 font-bold py-3 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 mb-3"
                  >
                    07428 693250
                  </a>
                  <p class="text-xs opacity-75">Available 24/7 • 30-min response</p>
                </div>
              </div>

              <!-- Categories -->
              <div class="bg-white p-6 rounded-xl shadow-lg">
                <h3 class="text-lg font-bold text-neutral mb-4">Categories</h3>
                <ul class="space-y-2">
                  <li v-for="category in categories" :key="category.name">
                    <a 
                      href="#" 
                      class="flex items-center justify-between text-gray-600 hover:text-primary transition-colors duration-200"
                    >
                      <span>{{ category.name }}</span>
                      <span class="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{{ category.count }}</span>
                    </a>
                  </li>
                </ul>
              </div>

              <!-- Quick Tips -->
              <div class="bg-gradient-to-br from-primary/5 to-blue-600/5 p-6 rounded-xl">
                <h3 class="text-lg font-bold text-neutral mb-4">Quick Tip</h3>
                <div class="flex items-start space-x-3">
                  <font-awesome-icon :icon="['fas', 'wrench']" class="text-primary mt-1" />
                  <div>
                    <p class="text-sm text-gray-700 mb-2">
                      <strong>Know your stopcock location!</strong> In a plumbing emergency, turning off your main water supply can prevent extensive damage.
                    </p>
                    <p class="text-xs text-gray-600">
                      Can't find it? Call <a href="tel:07428693250" class="text-primary font-semibold">07428 693250</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Breadcrumb from '../components/Breadcrumb.vue'
import { blogPosts, getFeaturedPost, getRecentPosts } from '../data/blog.js'

export default {
  name: 'BlogView',
  components: {
    Breadcrumb
  },
  data() {
    return {
      featuredPost: getFeaturedPost(),
      recentPosts: getRecentPosts(6).filter(post => !post.featured),
      categories: [
        { name: 'Emergency Services', count: 3 },
        { name: 'Maintenance', count: 2 },
        { name: 'Gas Safety', count: 1 },
        { name: 'Boilers', count: 1 },
        { name: 'DIY Tips', count: 1 }
      ]
    }
  },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' }
      return new Date(dateString).toLocaleDateString('en-UK', options)
    }
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>