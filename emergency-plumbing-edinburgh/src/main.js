import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

// FontAwesome setup
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { 
  faHome, 
  faWrench, 
  faBlog, 
  faEnvelope, 
  faPhone, 
  faChevronRight,
  faClock,
  faShield,
  faUsers,
  faStar,
  faCheckCircle,
  faTools,
  faWater,
  faFire,
  faSnowflake,
  faBars,
  faTimes
} from '@fortawesome/free-solid-svg-icons'

// Add icons to library
library.add(
  faHome, 
  faWrench, 
  faBlog, 
  faEnvelope, 
  faPhone, 
  faChevronRight,
  faClock,
  faShield,
  faUsers,
  faStar,
  faCheckCircle,
  faTools,
  faWater,
  faFire,
  faSnowflake,
  faBars,
  faTimes
)

const app = createApp(App)

app.use(router)
app.component('font-awesome-icon', FontAwesomeIcon)

app.mount('#app')