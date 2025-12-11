import { useHead } from '@unhead/vue'
import { onMounted } from 'vue'

/**
 * Composable for managing SEO meta tags across the application
 * Provides dynamic meta tags, Open Graph, Twitter Cards, and canonical URLs
 */
export function useSEO(options = {}) {
  const {
    title = 'Legal Crest - Professional Legal Marketing Studio for Law Firms',
    description = 'Elite legal marketing studio for Am Law 100 firms and boutiques specializing in regulatory strategy, litigation campaigns, M&A deal velocity, crisis management, and thought leadership',
    keywords = 'legal marketing for law firms, law firm marketing agency, legal marketing services, regulatory compliance strategy for lawyers, litigation campaign management, legal crisis communication, M&A transaction marketing, thought leadership for attorneys, law firm growth strategies, legal practice marketing, Am Law 100 marketing services, boutique law firm marketing, legal brand development, attorney marketing solutions, legal content marketing',
    canonical = '',
    ogImage = '/og-image.jpg',
    ogType = 'website',
    twitterCard = 'summary_large_image',
    author = 'Legal Crest',
    publishedTime = null,
    modifiedTime = null,
    locale = 'en_US',
    siteName = 'Legal Crest',
    ogImageAlt = 'Legal Crest legal marketing experts collaborating with clients',
    twitterHandle = '@legalcrest',
    twitterImageAlt = null,
  } = options

  const baseUrl = 'https://legalcrest.com'
  const fullCanonical = canonical ? `${baseUrl}${canonical}` : baseUrl
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`
  const computedTwitterImageAlt = twitterImageAlt || ogImageAlt

  const headConfig = {
    title,
    meta: [
      // Primary Meta Tags
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { name: 'author', content: author },
      { name: 'robots', content: 'index, follow' },
       { name: 'language', content: locale },

      // Open Graph
      { property: 'og:type', content: ogType },
      { property: 'og:url', content: fullCanonical },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: fullOgImage },
      { property: 'og:image:alt', content: ogImageAlt },
      { property: 'og:site_name', content: siteName },
      { property: 'og:locale', content: locale },

      // Twitter Card
      { name: 'twitter:card', content: twitterCard },
      { name: 'twitter:site', content: twitterHandle },
      { name: 'twitter:creator', content: twitterHandle },
      { name: 'twitter:url', content: fullCanonical },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: fullOgImage },
      { name: 'twitter:image:alt', content: computedTwitterImageAlt },
    ],
    link: [
      // Canonical URL
      { rel: 'canonical', href: fullCanonical },
      { rel: 'alternate', hreflang: 'en', href: fullCanonical },
    ],
  }

  // Add article-specific meta tags if provided
  if (publishedTime) {
    headConfig.meta.push({ property: 'article:published_time', content: publishedTime })
  }
  if (modifiedTime) {
    headConfig.meta.push({ property: 'article:modified_time', content: modifiedTime })
  }

  useHead(headConfig)
}

/**
 * Helper function to create structured data (JSON-LD)
 * Returns a script tag configuration for useHead
 */
export function useStructuredData(schema) {
  return {
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(schema),
      },
    ],
  }
}

/**
 * Generate Organization schema
 */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Legal Crest',
    description: 'Elite legal marketing studio for Am Law 100 firms and boutiques specializing in regulatory compliance strategy, high-stakes litigation campaign management, M&A deal velocity acceleration, corporate crisis communication, and thought leadership development for attorneys and law firms.',
    url: 'https://legalcrest.com',
    logo: 'https://legalcrest.com/favicon.svg',
    telephone: '+1-332-555-7180',
    email: 'intake@legalcrest.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'New York',
      addressRegion: 'NY',
      addressCountry: 'US',
    },
    areaServed: 'Worldwide',
    sameAs: [
      'https://linkedin.com/company/legalcrest',
      'https://twitter.com/legalcrest',
    ],
    priceRange: '$$$$',
    slogan: 'Strategic Legal Marketing for Top-Tier Law Firms',
    knowsAbout: [
      'Legal Marketing for Law Firms',
      'Regulatory Compliance Strategy',
      'Litigation Campaign Management',
      'M&A Transaction Marketing',
      'Crisis Communication for Law Firms',
      'Legal Thought Leadership',
      'Law Firm Growth Strategies',
      'Attorney Brand Development'
    ],
  }
}

/**
 * Generate WebSite schema with SearchAction for sitelinks search enhancements
 */
export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Legal Crest',
    url: 'https://legalcrest.com',
    inLanguage: 'en-US',
    publisher: {
      '@type': 'Organization',
      name: 'Legal Crest',
      url: 'https://legalcrest.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://legalcrest.com/favicon.svg',
      },
    },
    sameAs: [
      'https://linkedin.com/company/legalcrest',
      'https://twitter.com/legalcrest',
    ],
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://legalcrest.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }
}

/**
 * Generate LocalBusiness schema
 */
export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Legal Crest',
    description: 'Professional legal marketing agency providing strategic marketing services for law firms including regulatory compliance strategy, litigation campaign management, M&A transaction enablement, crisis communication, and thought leadership development. Serving Am Law 100 firms and boutique practices worldwide.',
    url: 'https://legalcrest.com',
    logo: 'https://legalcrest.com/favicon.svg',
    image: 'https://legalcrest.com/og-image.jpg',
    telephone: '+1-332-555-7180',
    email: 'intake@legalcrest.com',
    priceRange: '$$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.7128,
      longitude: -74.0060,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '127',
    },
    serviceType: [
      'Legal Marketing Services',
      'Law Firm Marketing Strategy',
      'Regulatory Compliance Consulting',
      'Litigation Campaign Management',
      'Crisis Communication for Law Firms',
      'M&A Transaction Marketing'
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Legal Marketing Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Regulatory Strategy & Board Advisory for Law Firms',
            description: 'Strategic regulatory compliance consulting and board advisory services for legal practices'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Litigation Campaign Management Services',
            description: 'Comprehensive litigation marketing and campaign management for high-stakes legal cases'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'M&A Deal Velocity & Transaction Marketing',
            description: 'Marketing and communication strategies for mergers, acquisitions, and complex transactions'
          }
        }
      ]
    }
  }
}

/**
 * Generate schema for the entire services catalog
 */
export function getServiceCatalogSchema(services = [], baseUrl = 'https://legalcrest.com') {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Legal Marketing Services for Law Firms - Complete Service Catalog',
    description: 'Comprehensive legal marketing services including regulatory compliance strategy, litigation campaign management, M&A transaction marketing, crisis communication, and thought leadership for Am Law 100 firms and boutique practices.',
    url: `${baseUrl}/services`,
    provider: {
      '@type': 'Organization',
      name: 'Legal Crest',
      description: 'Professional legal marketing agency for top-tier law firms'
    },
    itemListElement: services.map((service, index) => ({
      '@type': 'Offer',
      position: index + 1,
      itemOffered: {
        '@type': 'Service',
        name: `${service.title} - Legal Marketing Services`,
        description: `${service.description} Professional marketing solutions for law firms and legal practices.`,
        url: `${baseUrl}/services/${service.slug}`,
        category: 'Legal Marketing Services for Law Firms'
      },
    })),
  }
}

/**
 * Generate Service schema for individual legal services
 */
export function getServiceSchema(service, baseUrl = 'https://legalcrest.com') {
  const url = `${baseUrl}/services/${service.slug}`
  const imagePath = service.image || '/og-image.jpg'
  const image = imagePath.startsWith('http') ? imagePath : `${baseUrl}${imagePath}`

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${service.title} - Legal Marketing Services for Law Firms`,
    alternateName: service.focus || service.title,
    description: `${service.fullDescription || service.description} Professional legal marketing services for Am Law 100 firms and boutique practices.`,
    url,
    image,
    provider: {
      '@type': 'Organization',
      name: 'Legal Crest',
      url: baseUrl,
      sameAs: [
        'https://linkedin.com/company/legalcrest',
        'https://twitter.com/legalcrest',
      ],
    },
    brand: {
      '@type': 'Brand',
      name: 'Legal Crest',
      slogan: 'Strategic Legal Marketing for Top-Tier Law Firms'
    },
    serviceType: `${service.focus || 'Legal Marketing Services'} for Law Firms`,
    areaServed: ['North America', 'EMEA', 'APAC'],
    audience: {
      '@type': 'Audience',
      audienceType: 'Am Law 100 firms, boutique law firms, corporate legal teams, and litigation practices',
    },
    serviceOutput: service.deliverables || [],
    termsOfService: `${baseUrl}/services`,
    category: 'Legal Marketing Services',
    keywords: `${service.title.toLowerCase()}, legal marketing for law firms, attorney marketing solutions, law firm growth strategies`,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      price: '0',
      priceCurrency: 'USD',
      url,
      description: `${service.description} Comprehensive legal marketing solutions for professional law firms.`,
    },
  }
}

/**
 * Generate schema for an individual attorney
 */
export function getAttorneySchema(attorney) {
  if (!attorney) {
    return null
  }

  const [primaryCredential] = (attorney.credentials || '').split(',')

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: attorney.name,
    jobTitle: attorney.title,
    description: `${attorney.specialization} | ${attorney.credentials}`,
    worksFor: {
      '@type': 'Organization',
      name: 'Legal Crest',
      url: 'https://legalcrest.com',
    },
    image: attorney.image,
    knowsAbout: attorney.specialization,
  }

  if (primaryCredential) {
    schema.alumniOf = {
      '@type': 'CollegeOrUniversity',
      name: primaryCredential.trim(),
    }
  }

  return schema
}

/**
 * Generate ItemList schema for multiple attorneys
 */
export function getAttorneyListSchema(attorneys = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Legal Crest Senior Attorneys',
    itemListElement: attorneys
      .map((attorney, index) => {
        const personSchema = getAttorneySchema(attorney)
        if (!personSchema) return null
        return {
          '@type': 'ListItem',
          position: index + 1,
          item: personSchema,
        }
      })
      .filter(Boolean),
  }
}

/**
 * Generate Review/Testimonials schema
 */
export function getReviewListSchema(testimonials = [], options = {}) {
  const {
    pageTitle = 'Client Testimonials',
    reviewNamePrefix = 'Client Testimonial',
    averageRating = '4.9',
    itemReviewed = {
      '@type': 'Organization',
      name: 'Legal Crest',
      url: 'https://legalcrest.com',
    },
  } = options

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: pageTitle,
    itemListElement: testimonials.map((testimonial, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Review',
        name: `${reviewNamePrefix} #${index + 1}`,
        reviewBody: testimonial.quote,
        author: {
          '@type': 'Person',
          name: testimonial.client || testimonial.author || 'Verified Client',
          jobTitle: testimonial.role || undefined,
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: testimonial.rating || '5',
          bestRating: '5',
        },
        itemReviewed,
      },
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: averageRating,
      bestRating: '5',
      reviewCount: String(Math.max(testimonials.length, 1)),
    },
  }
}

/**
 * Generate FAQPage schema
 */
export function getFAQSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * Generate Article/BlogPosting schema
 */
export function getArticleSchema(article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${article.title} - Legal Marketing Insights for Law Firms`,
    description: `${article.summary} Expert insights on legal marketing strategies for attorneys and law firms.`,
    image: article.image ? `https://legalcrest.com${article.image}` : 'https://legalcrest.com/og-image.jpg',
    author: {
      '@type': 'Organization',
      name: 'Legal Crest',
      url: 'https://legalcrest.com',
      description: 'Professional legal marketing agency for top-tier law firms'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Legal Crest',
      logo: {
        '@type': 'ImageObject',
        url: 'https://legalcrest.com/favicon.svg',
      },
    },
    datePublished: article.publishedDate || '2025-11-27',
    dateModified: article.modifiedDate || '2025-11-27',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://legalcrest.com/insights/${article.slug}`,
    },
    keywords: `${article.category || 'legal marketing'}, law firm marketing insights, attorney marketing strategies, legal practice growth`,
    articleSection: article.category || 'Legal Marketing',
    about: {
      '@type': 'Thing',
      name: 'Legal Marketing for Law Firms',
      description: 'Strategic marketing solutions and insights for legal professionals and law firms'
    }
  }
}

/**
 * Generate BreadcrumbList schema
 */
export function getBreadcrumbSchema(breadcrumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `https://legalcrest.com${crumb.path}`,
    })),
  }
}

/**
 * Deferred structured data composable for performance optimization
 * Loads structured data using onMounted + requestIdleCallback to avoid blocking render
 * Uses manual DOM injection instead of useHead() to avoid context errors
 * @param {Function|Array<Function>} schemaFunctions - Schema generator function(s) to execute
 * @param {Object} options - Configuration options
 * @returns {void}
 */
export function useDeferredStructuredData(schemaFunctions, options = {}) {
  const { timeout = 2000 } = options

  if (typeof window === 'undefined') return

  onMounted(() => {
    const scheduleSchemaInjection = () => {
      // Normalize to array
      const schemas = Array.isArray(schemaFunctions) ? schemaFunctions : [schemaFunctions]

      // Inject each schema directly into DOM (avoids useHead() context error)
      schemas.forEach(schemaFn => {
        try {
          const schema = typeof schemaFn === 'function' ? schemaFn() : schemaFn

          // Create script element manually
          const script = document.createElement('script')
          script.type = 'application/ld+json'
          script.textContent = JSON.stringify(schema)

          // Append to document head
          document.head.appendChild(script)
        } catch (error) {
          // Silent fail for non-critical structured data
          console.warn('Failed to inject structured data:', error)
        }
      })
    }

    // Use requestIdleCallback for non-critical SEO data
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(scheduleSchemaInjection, { timeout })
    } else {
      // Fallback to setTimeout for browsers without requestIdleCallback
      setTimeout(scheduleSchemaInjection, 0)
    }
  })
}
