import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { imagetools } from 'vite-imagetools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      // Use runtime-only build - excludes template compiler (~10KB savings)
      template: {
        compilerOptions: {
          // Optimize whitespace handling for smaller output
          whitespace: 'condense',
        },
      },
    }),
    imagetools({
      defaultDirectives: () => {
        return new URLSearchParams({
          format: 'webp',
          quality: '85',
        })
      },
    }),
    // Custom plugin for async CSS loading and preloading
    {
      name: 'async-css-with-preload',
      enforce: 'post',
      transformIndexHtml(html) {
        // Transform CSS links to async load with preload for faster discovery
        return html.replace(
          /<link rel="stylesheet" crossorigin href="([^"]+\.css)">/g,
          (match, href) => {
            // Add preload for faster CSS discovery + async load using media trick
            return `<link rel="preload" href="${href}" as="style" onload="this.onload=null;this.rel='stylesheet'">\n    <noscript><link rel="stylesheet" href="${href}"></noscript>`
          }
        )
      },
    },
    // PurgeCSS temporarily disabled - was removing too much CSS
    // Will optimize CSS manually through critical CSS inlining and code splitting
    // Note: Compression removed - let hosting platforms (Netlify/Vercel) handle it automatically
    // This prevents ERR_CONTENT_DECODING_FAILED errors in production
  ],
  build: {
    // Target modern browsers for smaller bundles
    target: 'es2015',
    // Minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug'],
      },
      format: {
        comments: false,
      },
    },
    // Enable CSS minification (default: esbuild, optimized)
    cssMinify: true,
    // Enable CSS code splitting for better caching
    cssCodeSplit: true,
    // Chunk size warning limit
    chunkSizeWarningLimit: 600,
    // Rollup options for optimal code splitting
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching and performance
        manualChunks(id) {
          // Vendor chunks - split by library for better caching
          if (id.includes('node_modules')) {
            if (id.includes('vue-router')) return 'vue-router'
            if (id.includes('vue')) return 'vue'
            if (id.includes('@unhead')) return 'unhead'
            if (id.includes('@emailjs')) return 'emailjs'
            return 'vendor'
          }

          // Data chunks - split large data files for on-demand loading
          if (id.includes('/src/data/')) {
            if (id.includes('insights')) return 'insights'
            if (id.includes('services')) return 'services'
          }

          // Route chunks - split by logical groups for better code splitting
          if (id.includes('/src/composables/')) {
            return 'composables'
          }
        },
        // Asset file naming for better caching
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.')
          const ext = info[info.length - 1]
          if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico|webp)$/i.test(assetInfo.name)) {
            return `assets/images/[name]-[hash][extname]`
          } else if (/\.css$/i.test(assetInfo.name)) {
            return `assets/css/[name]-[hash][extname]`
          }
          return `assets/[name]-[hash][extname]`
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },
    // Inline small assets as base64
    assetsInlineLimit: 4096,
    // Enable source maps for production debugging (optional)
    sourcemap: false,
  },
  // Resolve configuration for runtime-only Vue
  resolve: {
    alias: {
      // Use runtime-only Vue build (smaller, no template compiler)
      // SFCs are pre-compiled during build, so compiler not needed in browser
      'vue': 'vue/dist/vue.runtime.esm-bundler.js',
    },
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['vue', 'vue-router', '@unhead/vue'],
    // @emailjs/browser is lazy-loaded only on Contact page, excluded from main bundle
    exclude: ['@emailjs/browser'],
  },
  // Server configuration
  server: {
    port: 3000,
    strictPort: false,
    host: true,
    open: true,
  },
  // Preview configuration
  preview: {
    port: 4173,
    strictPort: false,
    host: true,
    open: true,
  },
})
