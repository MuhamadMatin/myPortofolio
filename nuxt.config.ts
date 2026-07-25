// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/image', 'nuxt-icon', '@nuxtjs/sitemap', '@nuxtjs/seo'],
  ssr: true,

  site: {
    url: 'https://www.muhamadmatin.my.id',
    name: 'Muhamad Matin',
    description: 'Muhamad Matin is a full-stack web developer specializing in Nuxt.js, Laravel, and Vue.js. Explore his portfolio of projects, certifications, and technical achievements.',
    defaultLocale: 'en',
  },

  compatibilityDate: '2024-09-25',
});
