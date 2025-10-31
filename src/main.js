//import './assets/main.css'
import './style.css'
import './fanta.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

//import App from './Appq.vue'
//import router from './router'
import App from './App.vue'
const app = createApp(App)

app.use(createPinia())
//app.use(router)

app.mount('#app')
