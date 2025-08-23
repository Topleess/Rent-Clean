// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false }, // Отключаем devtools для улучшения производительности
  css: ['~/assets/css/tailwind.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/google-fonts'
  ],
  googleFonts: {
    families: {
      Inter: [400, 500, 600, 700], // Уменьшаем количество весов шрифтов
    },
    display: 'swap', // Улучшаем загрузку шрифтов
    preload: true
  },
  app: {
    head: {
      title: 'CleanMarket - Маркетплейс уборок для краткосрочной аренды',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { hid: 'description', name: 'description', content: 'Платформа для автоматизации уборок между бронированиями квартир' }
      ]
    }
  },
  // Оптимизация производительности
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'heroicons': ['@heroicons/vue/24/outline']
          }
        }
      }
    }
  },
  // Кэширование
  nitro: {
    compressPublicAssets: true
  }
})
