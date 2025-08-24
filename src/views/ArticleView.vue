<template>
  <div class="article" v-if="article">
    <Breadcrumb />
    
    <!-- Article Header -->
    <section class="bg-gradient-to-br from-primary/10 to-blue-600/10 py-12">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <div class="flex items-center justify-center space-x-4 text-sm text-gray-600 mb-4">
            <span class="bg-primary text-white px-3 py-1 rounded-full">{{ article.category }}</span>
            <span>{{ formatDate(article.date) }}</span>
            <span>by {{ article.author }}</span>
          </div>
          <h1 class="text-3xl md:text-4xl font-bold text-neutral mb-6">
            {{ article.title }}
          </h1>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            {{ article.excerpt }}
          </p>
        </div>
      </div>
    </section>

    <!-- Article Content -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <!-- Main Content -->
          <div class="lg:col-span-3">
            <article class="prose prose-lg max-w-none">
              <div class="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
                <img 
                  :src="article.image" 
                  :alt="article.title"
                  class="w-full h-64 object-cover"
                />
                <div class="p-8">
                  <!-- Article Content -->
                  <div v-html="article.content" class="article-content"></div>
                  
                  <!-- Emergency CTA in Article -->
                  <div class="bg-red-50 border-l-4 border-red-500 p-6 my-8">
                    <div class="flex items-center">
                      <font-awesome-icon :icon="['fas', 'phone']" class="text-red-500 text-2xl mr-4" />
                      <div>
                        <h3 class="text-lg font-bold text-red-700 mb-2">Emergency Plumbing Help Needed?</h3>
                        <p class="text-red-600 mb-3">
                          Don't wait for plumbing problems to get worse. Our certified engineers are available 24/7.
                        </p>
                        <a 
                          href="tel:07428693250"
                          class="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg inline-flex items-center space-x-2 transition-all duration-300"
                        >
                          <font-awesome-icon :icon="['fas', 'phone']" />
                          <span>Call Now: 07428 693250</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <!-- Related Articles -->
            <div class="mt-16">
              <h3 class="text-2xl font-bold text-neutral mb-8 border-b-2 border-primary pb-2">
                Related Articles
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <article 
                  v-for="relatedPost in relatedPosts"
                  :key="relatedPost.id"
                  class="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
                >
                  <img 
                    :src="relatedPost.image" 
                    :alt="relatedPost.title"
                    class="w-full h-48 object-cover"
                  />
                  <div class="p-6">
                    <div class="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <span class="bg-primary/10 text-primary px-2 py-1 rounded text-xs">{{ relatedPost.category }}</span>
                      <span>{{ formatDate(relatedPost.date) }}</span>
                    </div>
                    <h4 class="text-lg font-bold text-neutral mb-3 line-clamp-2">
                      <router-link 
                        :to="`/blog/${relatedPost.id}`"
                        class="hover:text-primary transition-colors duration-200"
                      >
                        {{ relatedPost.title }}
                      </router-link>
                    </h4>
                    <p class="text-gray-600 mb-4 line-clamp-2">{{ relatedPost.excerpt }}</p>
                    <router-link 
                      :to="`/blog/${relatedPost.id}`"
                      class="text-primary hover:text-blue-600 font-semibold flex items-center space-x-1"
                    >
                      <span>Read More</span>
                      <font-awesome-icon :icon="['fas', 'chevron-right']" class="text-xs" />
                    </router-link>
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
                  <font-awesome-icon :icon="['fas', 'phone']" class="text-4xl mb-4 animate-pulse" />
                  <h3 class="text-lg font-bold mb-2">Need Help?</h3>
                  <p class="text-sm mb-4 opacity-90">Call us now for immediate assistance</p>
                  <a 
                    href="tel:07428693250"
                    class="block bg-white text-red-600 font-bold py-3 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 mb-3"
                  >
                    07428 693250
                  </a>
                  <a 
                    href="https://wa.me/447428693250"
                    target="_blank"
                    class="block bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <font-awesome-icon :icon="['fas', 'envelope']" class="mr-2" />
                    WhatsApp us
                  </a>
                </div>
              </div>

              <!-- Article Navigation -->
              <div class="bg-white p-6 rounded-xl shadow-lg">
                <h3 class="text-lg font-bold text-neutral mb-4">Article Navigation</h3>
                <div class="space-y-3">
                  <router-link 
                    to="/blog"
                    class="flex items-center text-gray-600 hover:text-primary transition-colors duration-200"
                  >
                    <font-awesome-icon :icon="['fas', 'chevron-right']" class="mr-2 text-xs" />
                    <span>Back to Blog</span>
                  </router-link>
                  <router-link 
                    to="/emergency-plumbing"
                    class="flex items-center text-gray-600 hover:text-primary transition-colors duration-200"
                  >
                    <font-awesome-icon :icon="['fas', 'chevron-right']" class="mr-2 text-xs" />
                    <span>Our Services</span>
                  </router-link>
                  <router-link 
                    to="/contact"
                    class="flex items-center text-gray-600 hover:text-primary transition-colors duration-200"
                  >
                    <font-awesome-icon :icon="['fas', 'chevron-right']" class="mr-2 text-xs" />
                    <span>Contact Us</span>
                  </router-link>
                </div>
              </div>

              <!-- Quick Emergency Tips -->
              <div class="bg-gradient-to-br from-primary/5 to-blue-600/5 p-6 rounded-xl">
                <h3 class="text-lg font-bold text-neutral mb-4">Emergency Tips</h3>
                <ul class="space-y-3 text-sm">
                  <li class="flex items-start space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mt-1 flex-shrink-0" />
                    <span>Know your stopcock location</span>
                  </li>
                  <li class="flex items-start space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mt-1 flex-shrink-0" />
                    <span>Never ignore gas smells</span>
                  </li>
                  <li class="flex items-start space-x-2">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mt-1 flex-shrink-0" />
                    <span>Keep our number handy: 
                      <a href="tel:07428693250" class="text-primary font-semibold">07428 693250</a>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  <!-- 404 State -->
  <div v-else class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <h1 class="text-4xl font-bold text-neutral mb-4">Article Not Found</h1>
      <p class="text-gray-600 mb-8">Sorry, we couldn't find the article you're looking for.</p>
      <router-link to="/blog" class="btn-primary">
        Back to Blog
      </router-link>
    </div>
  </div>
</template>

<script>
import Breadcrumb from '../components/Breadcrumb.vue'
import { getPostById, getRecentPosts } from '../data/blog.js'

export default {
  name: 'ArticleView',
  components: {
    Breadcrumb
  },
  data() {
    return {
      article: null,
      relatedPosts: []
    }
  },
  watch: {
    '$route'() {
      this.loadArticle()
    }
  },
  mounted() {
    this.loadArticle()
  },
  methods: {
    loadArticle() {
      const articleId = this.$route.params.id
      this.article = getPostById(articleId)
      
      if (this.article) {
        // Update page title
        document.title = `${this.article.title} - Emergency Plumbing Edinburgh`
        
        // Get related posts (excluding current article)
        this.relatedPosts = getRecentPosts(4)
          .filter(post => post.id !== this.article.id)
          .slice(0, 2)
      }
    },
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

/* Article content styling */
.article-content {
  @apply text-gray-700 leading-relaxed;
}

.article-content h2 {
  @apply text-2xl font-bold text-neutral mt-8 mb-4;
}

.article-content h3 {
  @apply text-xl font-bold text-neutral mt-6 mb-3;
}

.article-content p {
  @apply mb-4;
}

.article-content ul, .article-content ol {
  @apply mb-4 pl-6;
}

.article-content li {
  @apply mb-2;
}

.article-content strong {
  @apply font-semibold text-neutral;
}

.article-content a {
  @apply text-primary hover:text-blue-600 underline;
}
</style>