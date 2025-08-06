import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'
import pinia from './stores'

createApp(App).use(ElementPlus).use(pinia).use(router).mount('#app')

window.addEventListener('storage', (e) => {
  localStorage.setItem(e.key, e.oldValue)
})
window.addEventListener('storage', (e) => {
  this.sessionStorage.setItem(e.key, e.oldValue)
})
