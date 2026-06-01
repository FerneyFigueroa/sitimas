
import './assets/css/main.css'
// Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'

import Toast from "vue-toastification"
import "vue-toastification/dist/index.css"
// Iconos
import './assets/bootstrap-icons/bootstrap-icons.css'

import AOS from 'aos'
import 'aos/dist/aos.css'

import { createApp } from 'vue'
import App from './App.vue'
import route from './routes'

AOS.init({
  duration: 1000,
  once: true,
})

const app = createApp(App)

app.use(route)
app.use(Toast, {
  position: "top-right",
  timeout: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
})
app.mount('#app')