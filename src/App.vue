<script setup>
import { onMounted, onBeforeUnmount, ref, nextTick, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import brandMark from './assets/logo.svg'
import { useDeferredStructuredData, getOrganizationSchema, getWebSiteSchema } from './composables/useSEO'

const router = useRouter()
const route = useRoute()

const navLinks = [
  { label: 'Services', target: '/services' },
  { label: 'Process', target: '/process' },
  { label: 'Case Results', target: '/case-results' },
  { label: 'Insights', target: '/insights' },
  { label: 'Contact', target: '/contact' },
]

const offices = ['New York · HQ', 'London · EMEA Hub', 'Singapore · APAC Studio', 'Dubai · MENA Desk']
const credentials = ['Chambers Band 1 Marketing Partner', 'Legal 500 Preferred Supplier', 'ISO 27001 Secure Ops']
const contactChannels = [
  { label: 'Concierge line', value: '+1 (332) 555-7180' },
  { label: 'Global intake', value: 'intake@legalcrest.com' },
  { label: 'Secure data room', value: 'vault.legalcrest.com' },
]

const currentYear = new Date().getFullYear()
const theme = ref('dark')
const showBackToTop = ref(false)
const isNavigating = ref(false)

// Prefetch routes on hover for instant navigation
const handlePrefetch = (target) => {
  if (!target || typeof window === 'undefined') return
  router.resolve(target)
}

let observer
let ticking = false
let prefersInstantReveal = false
let cachedAnimatedBlocks = null
let resizeObserverAttached = false
let prefersReducedMotionQuery = null
const isObserverSupported = typeof window !== 'undefined' && 'IntersectionObserver' in window
let removeNavigationGuard

const applyTheme = (value) => {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', value)
  }
  try {
    localStorage.setItem('lc-theme', value)
  } catch (error) {
    // ignore storage issues
  }
}

const toggleTheme = () => {
  const nextTheme = theme.value === 'dark' ? 'light' : 'dark'
  theme.value = nextTheme
  applyTheme(nextTheme)
}

const handleScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      showBackToTop.value = window.scrollY > 300
      ticking = false
    })
    ticking = true
  }
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const updateInstantRevealPreference = () => {
  if (typeof window === 'undefined') return
  if (!prefersReducedMotionQuery && typeof window.matchMedia === 'function') {
    prefersReducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotionQuery.addEventListener('change', handleMotionPreferenceChange)
  }
  prefersInstantReveal =
    !isObserverSupported ||
    (prefersReducedMotionQuery ? prefersReducedMotionQuery.matches : false)
}

const scheduleObserveElements = () => {
  const run = () => {
    cachedAnimatedBlocks = null
    observeElements()
  }
  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(run)
  } else {
    requestAnimationFrame(run)
  }
}

const handleMotionPreferenceChange = () => {
  updateInstantRevealPreference()
  scheduleObserveElements()
}

const observeElements = () => {
  if (typeof document === 'undefined') return
  if (!cachedAnimatedBlocks) {
    cachedAnimatedBlocks = document.querySelectorAll('[data-animate]')
  }

  // Early return if no animated elements found (prevents unnecessary iteration)
  if (cachedAnimatedBlocks.length === 0) return

  cachedAnimatedBlocks.forEach((block) => {
    if (prefersInstantReveal || !isObserverSupported) {
      block.classList.add('is-visible')
      if (isObserverSupported) {
        observer?.unobserve(block)
      }
    } else {
      observer?.observe(block)
    }
  })
}

const handleResize = () => {
  updateInstantRevealPreference()
  if (prefersInstantReveal) {
    scheduleObserveElements()
  }
}

// SEO - Keep only critical meta tags synchronous
useHead({
  htmlAttrs: { lang: 'en' },
  meta: [
    { name: 'application-name', content: 'Legal Crest' },
    { name: 'apple-mobile-web-app-title', content: 'Legal Crest' },
    { name: 'theme-color', content: '#0f172a' },
  ],
})

// Defer structured data for performance - loads after initial render
useDeferredStructuredData([getOrganizationSchema, getWebSiteSchema])

onMounted(() => {
  try {
    const storedTheme = localStorage.getItem('lc-theme')
    if (storedTheme === 'light' || storedTheme === 'dark') {
      theme.value = storedTheme
    } else if (typeof window !== 'undefined' && window.matchMedia) {
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
      if (prefersLight) {
        theme.value = 'light'
      }
    }
  } catch (error) {
    // ignore preference issues
  }

  applyTheme(theme.value)
  updateInstantRevealPreference()

  // Back to top button scroll listener
  window.addEventListener('scroll', handleScroll, { passive: true })

  if (isObserverSupported) {
    observer = new IntersectionObserver(
      (entries) => {
        requestAnimationFrame(() => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer?.unobserve(entry.target)
            }
          })
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px 0px 0px' }
    )
  }

  // Defer observer setup to after first paint for better mobile performance
  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(() => {
      nextTick(() => {
        observeElements()
      })
    }, { timeout: 1000 })
  } else {
    // Fallback: defer to after paint
    requestAnimationFrame(() => {
      nextTick(() => {
        observeElements()
      })
    })
  }

  if (!resizeObserverAttached) {
    window.addEventListener('resize', handleResize, { passive: true })
    resizeObserverAttached = true
  }

  if (typeof window !== 'undefined' && !removeNavigationGuard) {
    removeNavigationGuard = router.beforeResolve((to, from, next) => {
      if (to.fullPath !== from.fullPath) {
        isNavigating.value = true
      }
      next()
    })

    router.afterEach(() => {
      window.requestAnimationFrame(() => {
        isNavigating.value = false
      })
    })
  }

  // Re-observe when route changes (optimized to prevent forced reflows)
  router.afterEach(async () => {
    updateInstantRevealPreference()
    // Removed manual scroll operations - router handles scrolling automatically
    // This eliminates forced reflows from querySelector + scrollIntoView
    await nextTick()
    // Defer re-observation to prevent blocking route transitions
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(scheduleObserveElements, { timeout: 500 })
    } else {
      setTimeout(scheduleObserveElements, 0)
    }
  })
})

onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', handleScroll)
  if (resizeObserverAttached) {
    window.removeEventListener('resize', handleResize)
    resizeObserverAttached = false
  }
  prefersReducedMotionQuery?.removeEventListener('change', handleMotionPreferenceChange)
  removeNavigationGuard?.()
})
</script>

<template>
  <div class="page-shell">
    <nav v-if="!route.meta.hideNav" class="nav" data-animate>
      <router-link to="/" class="brand">
        <img :src="brandMark" alt="Legal Crest monogram" class="brand-logo" width="40" height="40" />
        <div>
          <p class="brand-title">Legal Crest</p>
          <p class="brand-subtitle">Legal Marketing Studio</p>
        </div>
      </router-link>
      <div class="nav-links">
        <router-link
          v-for="link in navLinks"
          :key="link.target"
          :to="link.target"
          @mouseenter="handlePrefetch(link.target)"
          @focus="handlePrefetch(link.target)"
          @touchstart.passive="handlePrefetch(link.target)"
        >
          {{ link.label }}
        </router-link>
      </div>
      <div class="nav-actions">
        <router-link
          to="/book-consultation"
          class="btn primary"
          @mouseenter="handlePrefetch('/book-consultation')"
          @focus="handlePrefetch('/book-consultation')"
          @touchstart.passive="handlePrefetch('/book-consultation')"
        >
          Book Consultation
        </router-link>
        <button
          type="button"
          class="btn icon theme-toggle"
          @click="toggleTheme"
          :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`"
        >
          <span v-if="theme === 'dark'">🌞</span>
          <span v-else>🌙</span>
        </button>
      </div>
    </nav>

    <main>
      <Transition name="page-fade" mode="out-in">
        <router-view v-slot="{ Component }">
          <!-- KeepAlive caches visited pages for instant back navigation (eliminates lag) -->
          <KeepAlive :max="5">
            <component :is="Component" />
          </KeepAlive>
        </router-view>
      </Transition>
    </main>

    <Transition name="skeleton-fade">
      <div
        v-if="isNavigating"
        class="page-skeleton"
        aria-live="polite"
        role="status"
        aria-label="Loading next experience"
      >
        <span class="sr-only">Loading next page</span>
        <div class="skeleton-line" v-for="line in 3" :key="line" />
      </div>
    </Transition>

    <footer class="footer">
      <div class="footer-top">
        <div class="footer-brand">
          <p class="brand-title">Legal Crest</p>
          <p>
            Demand architecture and reputation stewardship for Am Law 100, elite boutiques, and in-house teams that need
            measurable momentum across every jurisdiction.
          </p>
        </div>
        <div class="footer-grid">
          <div class="footer-col">
            <p class="footer-label">Global offices</p>
            <ul>
              <li v-for="office in offices" :key="office">{{ office }}</li>
            </ul>
          </div>
          <div class="footer-col">
            <p class="footer-label">Credentials</p>
            <ul>
              <li v-for="item in credentials" :key="item">{{ item }}</li>
            </ul>
          </div>
          <div class="footer-col">
            <p class="footer-label">Contact</p>
            <ul>
              <li v-for="channel in contactChannels" :key="channel.label">
                <span>{{ channel.label }}</span>
                <strong>{{ channel.value }}</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© {{ currentYear }} Legal Crest. All rights reserved.</p>
        <div class="footer-links">
        <router-link
          to="/services"
          @mouseenter="handlePrefetch('/services')"
          @focus="handlePrefetch('/services')"
          @touchstart.passive="handlePrefetch('/services')"
        >
          Services
        </router-link>
        <router-link
          to="/process"
          @mouseenter="handlePrefetch('/process')"
          @focus="handlePrefetch('/process')"
          @touchstart.passive="handlePrefetch('/process')"
        >
          Process
        </router-link>
        <router-link
          to="/case-results"
          @mouseenter="handlePrefetch('/case-results')"
          @focus="handlePrefetch('/case-results')"
          @touchstart.passive="handlePrefetch('/case-results')"
        >
          Case Results
        </router-link>
        <router-link
          to="/contact"
          @mouseenter="handlePrefetch('/contact')"
          @focus="handlePrefetch('/contact')"
          @touchstart.passive="handlePrefetch('/contact')"
        >
          Contact
        </router-link>
      </div>
      </div>
    </footer>

    <!-- Back to Top Button -->
    <button
      v-if="showBackToTop"
      @click="scrollToTop"
      class="back-to-top"
      aria-label="Scroll back to top"
      type="button"
    >
      ↑
    </button>
  </div>
</template>
