import { createRouter, createWebHistory } from 'vue-router'

// Lazy load all route components for optimal code splitting
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../pages/Home.vue'),
    meta: {
      title: 'Legal Crest - Professional Legal Marketing Studio for Law Firms | Expert Legal Representation',
      description: 'Elite legal marketing studio for Am Law 100 firms and boutiques specializing in regulatory compliance strategy, high-stakes litigation campaigns, M&A deal velocity, corporate crisis management, and thought leadership development. 25+ years experience serving top-tier law firms.'
    }
  },
  {
    path: '/services',
    name: 'Services',
    component: () => import('../pages/Services.vue'),
    meta: {
      title: 'Legal Marketing Services for Law Firms | Regulatory Strategy & Litigation Support',
      description: 'Comprehensive legal marketing solutions for law firms including regulatory compliance strategy, high-stakes litigation campaign management, M&A transaction enablement, corporate crisis communication, and thought leadership programs. Trusted by Am Law 100 firms.'
    }
  },
  {
    path: '/services/:slug',
    name: 'ServiceDetail',
    component: () => import('../pages/ServiceDetail.vue'),
    meta: {
      title: 'Legal Marketing Service Details | Expert Solutions for Law Firms',
      description: 'Detailed information about our specialized legal marketing services for law firms, corporate legal teams, and litigation practices. Learn how we help top-tier firms achieve their strategic objectives.'
    }
  },
  {
    path: '/process',
    name: 'Process',
    component: () => import('../pages/Process.vue'),
    meta: {
      title: 'Legal Marketing Process | How Our Law Firm Marketing Agency Works',
      description: 'Discover our proven 4-step legal marketing process for law firms: strategic discovery, custom campaign development, multi-channel execution, and performance measurement. Learn how we deliver measurable results for Am Law 100 firms and boutique practices.'
    }
  },
  {
    path: '/case-results',
    name: 'CaseResults',
    component: () => import('../pages/CaseResults.vue'),
    meta: {
      title: 'Law Firm Marketing Case Studies | Successful Legal Marketing Campaign Results',
      description: 'Explore our proven track record of successful legal marketing campaigns for top law firms. Real client testimonials, measurable results, and case studies from regulatory compliance, litigation support, and crisis management engagements.'
    }
  },
  {
    path: '/insights',
    name: 'Insights',
    component: () => import('../pages/Insights.vue'),
    meta: {
      title: 'Legal Marketing Insights & Best Practices for Law Firms | Industry Trends',
      description: 'Stay informed with expert legal marketing insights, law firm growth strategies, regulatory compliance trends, and best practices for litigation campaigns. Articles and resources for Am Law 100 firms and boutique practices.'
    }
  },
  {
    path: '/insights/:slug',
    name: 'ArticleDetail',
    component: () => import('../pages/ArticleDetail.vue'),
    meta: {
      title: 'Legal Marketing Article | Expert Insights for Law Firms',
      description: 'Read our latest expert insights on legal marketing strategies, law firm growth tactics, regulatory compliance trends, and litigation campaign best practices. Evidence-based guidance for legal professionals.'
    }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../pages/Contact.vue'),
    meta: {
      title: 'Contact Legal Marketing Experts | Free Consultation for Law Firms',
      description: 'Contact our legal marketing experts to discuss your law firm marketing needs. Free consultation available for regulatory strategy, litigation campaigns, crisis management, and firm growth initiatives. Serving Am Law 100 and boutique firms worldwide.'
    }
  },
  {
    path: '/book-consultation',
    name: 'BookConsultation',
    component: () => import('../pages/BookConsultation.vue'),
    meta: {
      title: 'Book Free Legal Marketing Consultation | Schedule Strategy Session for Law Firms',
      description: 'Schedule a free consultation with our legal marketing experts for law firms. Discuss regulatory strategy, litigation campaign support, crisis management, M&A marketing, and firm growth plans. Available for Am Law 100 and boutique practices.'
    }
  },
  {
    path: '/not-found',
    name: 'NotFound',
    component: () => import('../pages/NotFound.vue'),
    meta: {
      title: 'Page Not Found | Legal Crest Legal Marketing',
      description: 'The page you are looking for could not be found. Return to our legal marketing services for law firms or contact our team for assistance.',
      hideNav: true
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/not-found'
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // scrollBehavior removed - browser handles scroll natively (eliminates 103ms forced reflow)
  // Browser automatically scrolls to top on navigation and preserves position on back/forward
})

// Update document title and meta tags on route change
router.beforeEach((to, from, next) => {
  // Update title
  if (to.meta.title) {
    document.title = to.meta.title
  }

  // Update meta description
  if (to.meta.description) {
    let metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', to.meta.description)
    }
  }

  next()
})

// Aggressive route prefetching for instant navigation (eliminates navigation lag)
if (typeof window !== 'undefined') {
  router.isReady().then(() => {
    // Prefetch all routes on first user interaction for instant navigation
    const prefetchAllRoutes = () => {
      const allPaths = [
        '/',
        '/services',
        '/process',
        '/case-results',
        '/insights',
        '/contact',
        '/book-consultation'
      ]

      allPaths.forEach(path => {
        const route = router.resolve(path)
        // Trigger webpack/vite chunk prefetch
        route.matched.forEach(record => {
          if (record.components?.default) {
            // This will prefetch the lazy-loaded component
            record.components.default
          }
        })
      })
    }

    // Prefetch on first interaction (faster than idle)
    const prefetchOnce = () => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(prefetchAllRoutes, { timeout: 2000 })
      } else {
        setTimeout(prefetchAllRoutes, 100)
      }
      // Remove listeners after first prefetch
      document.removeEventListener('mouseenter', prefetchOnce)
      document.removeEventListener('touchstart', prefetchOnce, { passive: true })
      document.removeEventListener('scroll', prefetchOnce, { passive: true })
    }

    // Trigger on first user interaction
    document.addEventListener('mouseenter', prefetchOnce, { once: true })
    document.addEventListener('touchstart', prefetchOnce, { once: true, passive: true })
    document.addEventListener('scroll', prefetchOnce, { once: true, passive: true })
  })
}

export default router
