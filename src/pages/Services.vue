<script setup>
import { services } from '../data/services'
import { useSEO, useDeferredStructuredData, getBreadcrumbSchema, getServiceCatalogSchema } from '../composables/useSEO'
import { useRouter } from 'vue-router'
import OptimizedImage from '../components/OptimizedImage.vue'
import { useRoutePrefetch } from '../composables/useRoutePrefetch'

// SEO Configuration
useSEO({
  title: 'Legal Marketing Services for Law Firms | Regulatory Strategy & Litigation Campaign Management',
  description: 'Comprehensive legal marketing services for Am Law 100 firms and boutiques: regulatory compliance strategy, high-stakes litigation campaign management, M&A deal velocity acceleration, crisis communication for law firms, client experience optimization, and thought leadership development. Strategic marketing solutions for legal professionals.',
  keywords: 'legal marketing services for law firms, law firm marketing agency services, regulatory compliance strategy for lawyers, litigation campaign management services, M&A transaction marketing for attorneys, legal crisis communication services, law firm thought leadership programs, legal practice marketing solutions, attorney brand development services, corporate law firm marketing, boutique law firm marketing services, legal content marketing strategy, lawyer reputation management',
  canonical: '/services',
  ogType: 'website',
})

// Defer all structured data for performance - eliminates 8+ synchronous useHead() calls
useDeferredStructuredData([
  () => getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]),
  () => getServiceCatalogSchema(services)
])

const router = useRouter()
const navigateToService = (slug) => {
  router.push(`/services/${slug}`)
}

const { prefetchRoute } = useRoutePrefetch()
</script>

<template>
  <section id="services" class="section" data-animate>
    <div class="section-header">
      <p class="eyebrow">Services</p>
      <h2>Built for modern legal teams that demand measurable momentum.</h2>
      <p class="lead">
        Modular engagements unlock senior strategists, trial-tested attorneys, and marketing technologists precisely
        when you need them most.
      </p>
    </div>
    <div class="service-grid">
      <article
        v-for="service in services"
        :key="service.slug"
        class="service-card"
        role="link"
        tabindex="0"
        :aria-label="`View more about ${service.title}`"
        @click="navigateToService(service.slug)"
        @keydown.enter.prevent="navigateToService(service.slug)"
        @keydown.space.prevent="navigateToService(service.slug)"
        @mouseenter="prefetchRoute(`/services/${service.slug}`)"
        @focus="prefetchRoute(`/services/${service.slug}`)"
        @touchstart.passive="prefetchRoute(`/services/${service.slug}`)"
      >
        <div class="service-photo">
          <OptimizedImage
            :src="service.image"
            :src-webp="service.imageWebP"
            :alt="`${service.title} preview`"
            width="800"
            height="600"
            loading="lazy"
            class="service-photo-img"
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 45vw, 100vw"
          />
          <span class="service-icon">{{ service.icon }}</span>
        </div>
        <h3>{{ service.title }}</h3>
        <div class="service-card-body">
          <p class="service-card-description">{{ service.description }}</p>
          <ul>
            <li v-for="item in service.highlights" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div class="service-card-actions">
          <router-link
            :to="{ path: '/book-consultation', query: { service: service.focus } }"
            class="btn primary"
            @click.stop
            @keydown.enter.stop
            @keydown.space.stop.prevent
            @mouseenter="prefetchRoute({ path: '/book-consultation', query: { service: service.focus } })"
            @focus="prefetchRoute({ path: '/book-consultation', query: { service: service.focus } })"
            @touchstart.passive="prefetchRoute({ path: '/book-consultation', query: { service: service.focus } })"
          >
            Book this service
          </router-link>
        </div>
      </article>
    </div>
  </section>
</template>
