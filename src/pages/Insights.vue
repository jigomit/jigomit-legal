<script setup>
import { insights } from '../data/insights'
import { useSEO, useDeferredStructuredData, getBreadcrumbSchema } from '../composables/useSEO'
import { useRoutePrefetch } from '../composables/useRoutePrefetch'

const highlightedCategories = [
  'Am Law Growth Ops',
  'Cross-Border M&A',
  'Crisis & Reputation',
  'Client Experience',
  'Thought Leadership',
]

const isHighlightedCategory = (category) => highlightedCategories.includes(category)
const { prefetchRoute } = useRoutePrefetch()

// SEO Configuration
useSEO({
  title: 'Legal Marketing Insights & Best Practices for Law Firms | Expert Thought Leadership',
  description: 'Expert insights on legal marketing strategy, law firm growth tactics, litigation campaign management, regulatory compliance trends, M&A transaction marketing, and crisis management for Am Law 100 firms and boutique practices. Evidence-based guidance for legal professionals.',
  keywords: 'legal marketing insights for law firms, law firm marketing blog, attorney marketing best practices, legal thought leadership articles, regulatory compliance strategy insights, litigation campaign management tips, law firm growth strategies, legal industry marketing trends, professional services marketing for lawyers, legal content marketing guide, attorney brand development insights',
  canonical: '/insights',
  ogType: 'website',
})

// Defer structured data for performance
useDeferredStructuredData([
  () => getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights' },
  ])
])
</script>

<template>
  <section id="insights" class="section insights" data-animate>
    <div class="section-header">
      <p class="eyebrow">Insights</p>
      <h2>Authority-building narratives your clients crave.</h2>
    </div>
    <div class="insight-grid">
      <article v-for="post in insights" :key="post.title" class="insight-card">
        <div class="insight-image-wrapper">
          <picture>
            <source :srcset="post.imageWebP" type="image/webp" />
            <img :src="post.image" :alt="post.title" loading="lazy" class="insight-thumbnail" />
          </picture>
        </div>
        <p class="category" :class="{ 'insight-accent': isHighlightedCategory(post.category) }">
          {{ post.category }}
        </p>
        <h3>{{ post.title }}</h3>
        <p>{{ post.summary }}</p>
        <div class="insight-meta">
          <span>{{ post.readTime }}</span>
          <router-link
            :to="`/insights/${post.slug}`"
            class="btn text"
            @mouseenter="prefetchRoute(`/insights/${post.slug}`)"
            @focus="prefetchRoute(`/insights/${post.slug}`)"
            @touchstart.passive="prefetchRoute(`/insights/${post.slug}`)"
          >
            Read article →
          </router-link>
        </div>
      </article>
    </div>
  </section>
</template>
