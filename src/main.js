import './style.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createHead } from '@unhead/vue/client'

const app = createApp(App)
const head = createHead()

app.use(router)
app.use(head)

// Mount immediately for faster initial render (no waiting for router)
// This eliminates the 2,840ms Element Render Delay
app.mount('#app')

// Remove loading skeleton after first render completes
if (typeof document !== 'undefined') {
  // Use requestAnimationFrame to ensure DOM is ready
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.add('app-mounted')
      const loader = document.getElementById('app-loader')
      if (loader) {
        // Fade out after actual content renders
        setTimeout(() => {
          loader.classList.add('hidden')
        }, 150)
      }
    })
  })
}

// Performance monitoring (optional - can be removed in production)
if (import.meta.env.DEV && typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart
        const connectTime = perfData.responseEnd - perfData.requestStart
        const renderTime = perfData.domComplete - perfData.domLoading

        console.log('⚡ Performance Metrics:')
        console.log(`  Page Load: ${pageLoadTime}ms`)
        console.log(`  Connect Time: ${connectTime}ms`)
        console.log(`  Render Time: ${renderTime}ms`)
      }
    }, 0)
  })
}
