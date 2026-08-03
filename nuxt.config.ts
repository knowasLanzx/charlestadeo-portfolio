export default defineNuxtConfig({
  devtools: { enabled: false },
  css: ['~/assets/css/main.css', '~/assets/css/collage.css'],
  dir: {
    public: 'assets'
  },
  app: {
    head: {
      title: 'Charles Lawrence I. Tadeo — Creative Portfolio',
      meta: [
        { name: 'description', content: 'Portfolio of Charles Lawrence I. Tadeo — video editor, web developer, and social media manager.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap' }
      ]
    }
  }
})
