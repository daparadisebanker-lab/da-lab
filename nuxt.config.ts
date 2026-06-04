export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      title: 'Muhammad Muaaz',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'description', content: 'Muhammad Muaaz — Artist. Lima, Peru. Painting, drawing, ceramics, and photography. NABA BA Fine Art applicant 2025.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@300;400;500;600&display=swap'
        }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      prismicEndpoint: process.env.NUXT_PUBLIC_PRISMIC_ENDPOINT || ''
    }
  }
})
