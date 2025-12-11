<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useSEO, useDeferredStructuredData, getLocalBusinessSchema, getBreadcrumbSchema, getAttorneyListSchema, getReviewListSchema } from '../composables/useSEO'
import OptimizedImage from '../components/OptimizedImage.vue'
import { useRoutePrefetch } from '../composables/useRoutePrefetch'
import { heroStats, trustBadges, practiceAreas, attorneys, whyChooseUs, testimonials, figureBadges } from '../data/homeData'

// Hero images - responsive JPEG + WebP (EAGER: above-the-fold, critical for LCP)
import heroIllustration from '../assets/images/hero/lawyer-professional-new.jpg?w=1200&as=src'
import heroIllustrationWebP from '../assets/images/hero/lawyer-professional-new.jpg?w=1200&format=webp&as=src'
import heroIllustrationSrcset from '../assets/images/hero/lawyer-professional-new.jpg?w=600;900;1200;1600&as=srcset'
import heroIllustrationWebPSrcset from '../assets/images/hero/lawyer-professional-new.jpg?w=600;900;1200;1600&format=webp&as=srcset'

// High court image - responsive sizes (EAGER: above-the-fold in hero visual)
import highCourtImage from '../assets/high-court.jpg'
import highCourtImageWebP from '../assets/high-court.webp'
// Generate responsive WebP sizes: 400w, 600w, 800w
import highCourtImageWebP400 from '../assets/high-court.webp?w=400'
import highCourtImageWebP600 from '../assets/high-court.webp?w=600'
import highCourtImageWebP800 from '../assets/high-court.webp?w=800'
// Generate responsive JPEG sizes: 400w, 600w, 800w (fallback)
import highCourtImageJPG400 from '../assets/high-court.jpg?w=400'
import highCourtImageJPG600 from '../assets/high-court.jpg?w=600'
import highCourtImageJPG800 from '../assets/high-court.jpg?w=800'

// SEO Configuration
useSEO({
  title: 'Legal Crest - Professional Legal Marketing Agency for Law Firms | Strategic Marketing Solutions',
  description: 'Elite legal marketing agency for Am Law 100 firms and boutiques. Specializing in regulatory compliance strategy, high-stakes litigation campaigns, M&A deal acceleration, crisis communication, and thought leadership. 25+ years experience, 10,000+ successful campaigns, 98% client satisfaction. Free consultation.',
  keywords: 'legal marketing agency for law firms, law firm marketing services, legal marketing strategy, attorney marketing solutions, litigation campaign management, regulatory compliance marketing for lawyers, M&A transaction marketing, legal crisis communication, thought leadership for law firms, law firm growth strategies, Am Law 100 marketing agency, boutique law firm marketing, legal practice development, professional services marketing for attorneys, legal brand strategy',
  canonical: '/',
  ogType: 'website',
})

// Practice area images - DYNAMIC LOADING (below-the-fold, reduces initial bundle by ~60KB)
const practiceImages = ref({
  corporate: { jpg: '', webp: '' },
  litigation: { jpg: '', webp: '' },
  realEstate: { jpg: '', webp: '' },
  crisis: { jpg: '', webp: '' },
})

// Attorney images - DYNAMIC LOADING (below-the-fold, reduces initial bundle by ~45KB)
const attorneyImages = ref({
  attorney1: { jpg: '', webp: '' },
  attorney2: { jpg: '', webp: '' },
  attorney3: { jpg: '', webp: '' },
})

let deferredAssetPromise = null
let mobileMediaQuery = null
let deferredImageObserver = null
let teardownMediaQuery = null

const loadDeferredAssets = () => {
  if (deferredAssetPromise) return deferredAssetPromise

  deferredAssetPromise = Promise.all([
    import('../assets/images/practice-areas/corporate-law.jpg'),
    import('../assets/images/practice-areas/corporate-law.webp'),
    import('../assets/images/practice-areas/litigation.jpg'),
    import('../assets/images/practice-areas/litigation.webp'),
    import('../assets/images/practice-areas/real-estate.jpg'),
    import('../assets/images/practice-areas/real-estate.webp'),
    import('../assets/images/practice-areas/crisis-management.jpg'),
    import('../assets/images/practice-areas/crisis-management.webp'),
    import('../assets/images/attorneys/attorney-1.jpg'),
    import('../assets/images/attorneys/attorney-1.webp'),
    import('../assets/images/attorneys/attorney-2.jpg'),
    import('../assets/images/attorneys/attorney-2.webp'),
    import('../assets/images/attorneys/attorney-3.jpg'),
    import('../assets/images/attorneys/attorney-3.webp'),
  ])
    .then((assets) => {
      const [
        corporateLawImg,
        corporateLawImgWebP,
        litigationImg,
        litigationImgWebP,
        realEstateImg,
        realEstateImgWebP,
        crisisImg,
        crisisImgWebP,
        attorney1,
        attorney1WebP,
        attorney2,
        attorney2WebP,
        attorney3,
        attorney3WebP,
      ] = assets

      practiceImages.value = {
        corporate: { jpg: corporateLawImg.default, webp: corporateLawImgWebP.default },
        litigation: { jpg: litigationImg.default, webp: litigationImgWebP.default },
        realEstate: { jpg: realEstateImg.default, webp: realEstateImgWebP.default },
        crisis: { jpg: crisisImg.default, webp: crisisImgWebP.default },
      }

      attorneyImages.value = {
        attorney1: { jpg: attorney1.default, webp: attorney1WebP.default },
        attorney2: { jpg: attorney2.default, webp: attorney2WebP.default },
        attorney3: { jpg: attorney3.default, webp: attorney3WebP.default },
      }
    })
    .catch((error) => {
      console.warn('Deferred asset load failed:', error)
      deferredAssetPromise = null
    })

  return deferredAssetPromise
}

const observeDeferredSections = () => {
  if (deferredImageObserver || typeof window === 'undefined') return

  const sections = ['practice-areas', 'attorneys']
    .map((id) => document.getElementById(id))
    .filter(Boolean)

  if (sections.length === 0) {
    loadDeferredAssets()
    return
  }

  deferredImageObserver = new IntersectionObserver(
    (entries) => {
      const isVisible = entries.some((entry) => entry.isIntersecting)
      if (isVisible) {
        loadDeferredAssets()
        deferredImageObserver?.disconnect()
        deferredImageObserver = null
      }
    },
    { rootMargin: '200px 0px 200px 0px' }
  )

  sections.forEach((section) => deferredImageObserver?.observe(section))
}

const setupDeferredLoading = () => {
  if (typeof window === 'undefined') {
    loadDeferredAssets()
    return
  }

  if (typeof window.matchMedia !== 'function') {
    loadDeferredAssets()
    return
  }

  mobileMediaQuery = window.matchMedia('(max-width: 768px)')

  const addChangeListener = (handler) => {
    if (typeof mobileMediaQuery.addEventListener === 'function') {
      mobileMediaQuery.addEventListener('change', handler)
    } else if (typeof mobileMediaQuery.addListener === 'function') {
      mobileMediaQuery.addListener(handler)
    }
  }

  const removeChangeListener = (handler) => {
    if (typeof mobileMediaQuery.removeEventListener === 'function') {
      mobileMediaQuery.removeEventListener('change', handler)
    } else if (typeof mobileMediaQuery.removeListener === 'function') {
      mobileMediaQuery.removeListener(handler)
    }
  }

  const evaluateStrategy = () => {
    if (!mobileMediaQuery.matches) {
      deferredImageObserver?.disconnect()
      deferredImageObserver = null
      loadDeferredAssets()
    } else if (!deferredAssetPromise) {
      observeDeferredSections()
    }
  }

  evaluateStrategy()
  addChangeListener(evaluateStrategy)

  return () => {
    if (mobileMediaQuery) {
      removeChangeListener(evaluateStrategy)
    }
  }
}

onMounted(() => {
  teardownMediaQuery = setupDeferredLoading()
})

onBeforeUnmount(() => {
  teardownMediaQuery?.()
  deferredImageObserver?.disconnect()
  deferredImageObserver = null
})

// Consolidate all structured data schemas and defer for performance
useDeferredStructuredData([
  getLocalBusinessSchema,
  () => getBreadcrumbSchema([{ name: 'Home', path: '/' }]),
  () => getAttorneyListSchema(attorneys),
  () => getReviewListSchema(testimonials, {
    pageTitle: 'Legal Crest Client Testimonials',
    reviewNamePrefix: 'Legal Crest Client Review',
    averageRating: '4.9',
    itemReviewed: {
      '@type': 'LegalService',
      name: 'Legal Crest Legal Marketing Services',
      url: 'https://legalcrest.com/services',
    },
  })
])

const { prefetchRoute } = useRoutePrefetch()
</script>

<template>
  <div class="home-page">
    <header class="hero" id="hero">
      <div class="hero-grid">
        <div class="hero-text">
          <p class="eyebrow">Professional Legal Services</p>
          <h1>
            Expert Legal Representation You Can Trust
          </h1>
          <p class="lead">
            Legal Crest is a full-service law firm providing expert legal counsel across
            <router-link
              to="/services"
              class="inline-link"
              @mouseenter="prefetchRoute('/services')"
              @focus="prefetchRoute('/services')"
              @touchstart.passive="prefetchRoute('/services')"
            >
              corporate law, litigation, real estate, and crisis management
            </router-link>.
            With over 25 years of experience, we deliver results-driven legal solutions tailored to your unique needs.
            <router-link
              to="/contact"
              class="inline-link"
              @mouseenter="prefetchRoute('/contact')"
              @focus="prefetchRoute('/contact')"
              @touchstart.passive="prefetchRoute('/contact')"
            >
              Schedule a free consultation
            </router-link>
            to discuss your legal needs.
          </p>
          <div class="cta-group">
            <router-link
              to="/contact"
              class="btn primary"
              @mouseenter="prefetchRoute('/contact')"
              @focus="prefetchRoute('/contact')"
              @touchstart.passive="prefetchRoute('/contact')"
            >
              Schedule Free Consultation
            </router-link>
            <a href="tel:+13325557180" class="btn ghost">Call Now: +1 (332) 555-7180</a>
          </div>
          <div class="hero-metrics">
            <div v-for="stat in heroStats" :key="stat.label" class="metric-card">
              <span class="metric-value">{{ stat.value }}</span>
              <p>{{ stat.label }}</p>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-figure">
            <OptimizedImage
              :src="heroIllustration"
              :src-webp="heroIllustrationWebP"
              :srcset="heroIllustrationSrcset"
              :srcset-webp="heroIllustrationWebPSrcset"
              alt="Professional lawyer providing legal counsel at Legal Crest law firm office"
              width="1200"
              height="800"
              loading="eager"
              sizes="(min-width: 1024px) 45vw, 100vw"
              fetchpriority="high"
            />
            <div class="figure-overlay">
              <p class="panel-label">Legal Crest Law Firm</p>
              <p class="figure-title">Professional Excellence. Proven Results.</p>
              <p>
                Our experienced attorneys combine legal expertise with personalized attention to deliver exceptional outcomes for every client.
              </p>
            </div>
            <div class="figure-badges">
              <span v-for="badge in figureBadges" :key="badge.label">
                <p class="figure-label">{{ badge.label }}</p>
                <p class="figure-value">{{ badge.value }}</p>
              </span>
            </div>
          </div>
          <div class="visual-card high-court-showcase">
            <p class="panel-label">Trusted Legal Authority</p>
            <div class="high-court-image-container">
              <OptimizedImage
                :src="highCourtImage"
                :src-webp="highCourtImageWebP"
                :srcset="`${highCourtImageJPG400} 400w, ${highCourtImageJPG600} 600w, ${highCourtImageJPG800} 800w`"
                :srcset-webp="`${highCourtImageWebP400} 400w, ${highCourtImageWebP600} 600w, ${highCourtImageWebP800} 800w`"
                alt="United States Supreme Court building representing legal authority and judicial expertise"
                width="800"
                height="593"
                class="high-court-image"
                sizes="(min-width: 1024px) 400px, (min-width: 768px) 350px, 320px"
              />
            </div>
            <p class="high-court-caption">Recognized expertise in judicial proceedings and legal advocacy</p>
          </div>
        </div>
      </div>
    </header>

    <!-- Practice Areas Section -->
    <section id="practice-areas" class="section" data-animate>
      <div class="section-header">
        <p class="eyebrow">Practice Areas</p>
        <h2>Comprehensive Legal Services</h2>
        <p>
          We provide expert legal counsel across multiple practice areas, ensuring you receive specialized representation for your specific legal needs.
        </p>
      </div>
      <div class="practice-grid">
        <article v-for="area in practiceAreas" :key="area.title" class="practice-card">
          <div class="practice-image-wrapper">
            <OptimizedImage
              v-if="practiceImages[area.imageKey]?.jpg"
              :src="practiceImages[area.imageKey].jpg"
              :src-webp="practiceImages[area.imageKey].webp"
              :alt="`${area.title} - ${area.description.substring(0, 60)}...`"
              width="800"
              height="600"
              loading="lazy"
              class="practice-image"
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 45vw, 100vw"
            />
          </div>
          <div class="practice-content">
            <span class="practice-icon">{{ area.icon }}</span>
            <h3>{{ area.title }}</h3>
            <p>{{ area.description }}</p>
            <router-link
              :to="{ path: '/services', query: { service: area.focus } }"
              class="btn text"
              @mouseenter="prefetchRoute({ path: '/services', query: { service: area.focus } })"
              @focus="prefetchRoute({ path: '/services', query: { service: area.focus } })"
              @touchstart.passive="prefetchRoute({ path: '/services', query: { service: area.focus } })"
            >
              Learn More →
            </router-link>
          </div>
        </article>
      </div>
      <div class="cta-center">
        <router-link
          to="/services"
          class="btn primary"
          @mouseenter="prefetchRoute('/services')"
          @focus="prefetchRoute('/services')"
          @touchstart.passive="prefetchRoute('/services')"
        >
          View All Services
        </router-link>
      </div>
    </section>

    <!-- Meet Our Attorneys Section -->
    <section id="attorneys" class="section" data-animate>
      <div class="section-header">
        <p class="eyebrow">Our Legal Team</p>
        <h2>Meet Our Attorneys</h2>
        <p>
          Experienced legal professionals dedicated to protecting your rights and achieving favorable outcomes.
        </p>
      </div>
      <div class="attorneys-grid">
        <article v-for="attorney in attorneys" :key="attorney.name" class="attorney-card">
          <div class="attorney-image-wrapper">
            <picture v-if="attorneyImages[attorney.imageKey]?.jpg">
              <source :srcset="attorneyImages[attorney.imageKey].webp" type="image/webp" />
              <img
                :src="attorneyImages[attorney.imageKey].jpg"
                :alt="`${attorney.name}, ${attorney.title} specializing in ${attorney.specialization}`"
                width="400"
                height="500"
                loading="lazy"
                class="attorney-photo"
              />
            </picture>
          </div>
          <div class="attorney-info">
            <h3>{{ attorney.name }}</h3>
            <p class="attorney-title">{{ attorney.title }}</p>
            <p class="attorney-specialization">{{ attorney.specialization }}</p>
            <div class="attorney-meta">
              <span class="attorney-experience">{{ attorney.experience }} Experience</span>
              <span class="attorney-credentials">{{ attorney.credentials }}</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section id="why-choose" class="section alt-bg" data-animate>
      <div class="section-header">
        <p class="eyebrow">Why Choose Legal Crest</p>
        <h2>Your Trusted Legal Partner</h2>
      </div>
      <div class="features-grid">
        <article v-for="feature in whyChooseUs" :key="feature.title" class="feature-card">
          <span class="feature-icon">{{ feature.icon }}</span>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.detail }}</p>
        </article>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="section" data-animate>
      <div class="section-header">
        <p class="eyebrow">Client Testimonials</p>
        <h2>What Our Clients Say</h2>
      </div>
      <div class="testimonials-grid">
        <article v-for="testimonial in testimonials" :key="testimonial.client" class="testimonial-card">
          <div class="quote-icon">"</div>
          <p class="testimonial-quote">{{ testimonial.quote }}</p>
          <div class="testimonial-author">
            <p class="author-name">{{ testimonial.client }}</p>
            <p class="author-role">{{ testimonial.role }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- Trust Badges -->
    <section id="trust" class="trust" data-animate>
      <p class="eyebrow">Recognized By</p>
      <div class="trust-logos">
        <span v-for="badge in trustBadges" :key="badge">{{ badge }}</span>
      </div>
    </section>

    <!-- Final CTA Section -->
    <section id="cta-final" class="section cta-section" data-animate>
      <div class="cta-content">
        <h2>Ready to Discuss Your Legal Needs?</h2>
        <p>Schedule a free consultation with our experienced legal team today.</p>
        <div class="cta-group">
          <router-link
            to="/contact"
            class="btn primary large"
            @mouseenter="prefetchRoute('/contact')"
            @focus="prefetchRoute('/contact')"
            @touchstart.passive="prefetchRoute('/contact')"
          >
            Schedule Free Consultation
          </router-link>
          <a href="tel:+13325557180" class="btn ghost large">Call: +1 (332) 555-7180</a>
        </div>
        <p class="cta-note">Available 24/7 for urgent legal matters</p>
      </div>
    </section>
  </div>
</template>
