<script setup>
import { computed, watch, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { insights } from '../data/insights'
import { useSEO, useDeferredStructuredData, getArticleSchema, getBreadcrumbSchema } from '../composables/useSEO'

const route = useRoute()
const router = useRouter()

const article = computed(() => {
  return insights.find(insight => insight.slug === route.params.slug)
})

// Load article content on-demand for optimal bundle size
const articleContent = ref('')
const isLoadingContent = ref(false)

const loadArticleContent = async (slug) => {
  if (!slug) return

  isLoadingContent.value = true
  try {
    const response = await fetch(`/data/insights/${slug}.json`)
    if (response.ok) {
      const data = await response.json()
      articleContent.value = data.content
    } else {
      articleContent.value = 'Content not available.'
    }
  } catch (error) {
    articleContent.value = 'Error loading content.'
  } finally {
    isLoadingContent.value = false
  }
}

// Load content when article changes
watch(article, (newArticle) => {
  if (newArticle) {
    loadArticleContent(newArticle.slug)
  }
}, { immediate: true })

// Dynamic SEO for article
watch(article, (newArticle) => {
  if (newArticle) {
    // Keep critical meta tags synchronous for SEO
    useSEO({
      title: `${newArticle.title} | Legal Crest Insights`,
      description: newArticle.summary,
      keywords: `${newArticle.category}, legal marketing, law firm strategy, ${newArticle.title.toLowerCase()}`,
      canonical: `/insights/${newArticle.slug}`,
      ogType: 'article',
    })

    // Defer structured data for performance
    useDeferredStructuredData([
      () => getArticleSchema(newArticle),
      () => getBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Insights', path: '/insights' },
        { name: newArticle.title, path: `/insights/${newArticle.slug}` },
      ])
    ])
  }
}, { immediate: true })

const goBack = () => {
  router.push('/insights')
}
</script>

<template>
  <div class="page-content">
    <!-- Article Not Found -->
    <section v-if="!article" class="section" data-animate>
      <div class="section-header">
        <h2>Article Not Found</h2>
        <p>The article you're looking for doesn't exist or has been removed.</p>
        <router-link to="/insights" class="btn primary">Back to Insights</router-link>
      </div>
    </section>

    <!-- Article Content -->
    <article v-else class="section article-detail" data-animate>
      <!-- Back Button -->
      <button @click="goBack" class="back-link" type="button">
        ← Back to Insights
      </button>

      <!-- Article Header -->
      <div class="article-header">
        <div class="article-image-wrapper">
          <img :src="article.image" :alt="article.title" class="article-hero-image" />
        </div>
        <div class="article-meta-header">
          <span class="article-category">{{ article.category }}</span>
          <h1 class="article-title">{{ article.title }}</h1>
          <p class="article-summary">{{ article.summary }}</p>
          <div class="article-meta-info">
            <span class="read-time">{{ article.readTime }}</span>
          </div>
        </div>
      </div>

      <!-- Article Body -->
      <div class="article-content">
        <div v-if="isLoadingContent" class="loading-spinner">Loading article...</div>
        <div v-else-if="articleContent" v-html="formatContent(articleContent)" class="prose"></div>
        <div v-else class="error-message">Unable to load article content.</div>
      </div>

      <!-- Back to Insights CTA -->
      <div class="article-footer">
        <router-link to="/insights" class="btn primary">← Back to All Insights</router-link>
        <router-link to="/contact" class="btn ghost">Discuss Your Needs</router-link>
      </div>
    </article>
  </div>
</template>

<script>
export default {
  methods: {
    formatContent(content) {
      // Simple markdown-to-HTML converter
      let html = content
        // Headers
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        // Bold
        .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
        // Lists
        .replace(/^\- (.*$)/gim, '<li>$1</li>')
        // Paragraphs
        .replace(/\n\n/g, '</p><p>')

      // Wrap lists
      html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')

      // Wrap in paragraph tags
      html = '<p>' + html + '</p>'

      // Clean up empty paragraphs
      html = html.replace(/<p><\/p>/g, '')
      html = html.replace(/<p>(<h[1-6]>)/g, '$1')
      html = html.replace(/(<\/h[1-6]>)<\/p>/g, '$1')
      html = html.replace(/<p>(<ul>)/g, '$1')
      html = html.replace(/(<\/ul>)<\/p>/g, '$1')

      return html
    }
  }
}
</script>
