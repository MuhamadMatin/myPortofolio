<script setup lang="ts">
  const route = useRequestURL().origin;
</script>

<template>
  <Head>
    <!-- ini merupakan cara menambahkan head pada Nuxt -->
    <Html lang="en" />
    <!-- Google verification -->
    <Title>Muhamad Matin | Full-Stack Web Developer Portfolio</Title>
    <Meta name="google-site-verification" content="ncQbs7NO4o7Kqbi52iJFLJwFkgho9AW43lM5F4YH694" />

    <!-- Meta umum untuk SEO -->
    <Meta name="title" content="Muhamad Matin | Full-Stack Web Developer Portfolio" />
    <Meta name="description" content="Muhamad Matin is a full-stack web developer specializing in Nuxt.js, Laravel, and Vue.js. Explore Matin's projects, achievements, and skills in modern web development." />
    <Meta name="keywords" content="Muhamad Matin, matin, muhamad matin portfolio, Matin developer, Matin web developer, Matin full stack, Muhammad Matin, portfolio matin, Nuxt.js developer, Laravel developer, Vue.js developer, web development Indonesia, frontend developer, backend developer, Matin programmer" />
    <Meta name="author" content="Muhamad Matin" />
    <Meta name="robots" content="index, follow" />
    <!-- Meta untuk mobile responsiveness -->
    <Meta name="viewport" content="width=device-width, initial-scale=1" />
    <!-- Canonical URL -->
    <Link rel="canonical" href="https://www.muhamadmatin.my.id" />

    <!-- Open Graph Meta untuk Facebook, LinkedIn, dll. -->
    <Meta property="og:title" content="Muhamad Matin | Full-Stack Web Developer Portfolio" />
    <Meta property="og:description" content="Muhamad Matin is a full-stack web developer specializing in Nuxt.js, Laravel, and Vue.js. Explore his projects, achievements, and technical skills." />
    <Meta property="og:image" :content="`${route}/images/meta/thumbnail2.webp`" />
    <Meta property="og:type" content="website" />
    <Meta property="og:url" content="https://www.muhamadmatin.my.id" />
    <Meta property="og:site_name" content="Muhamad Matin Portfolio" />
    <Meta property="og:locale" content="en_US" />

    <!-- Meta untuk Twitter -->
    <Meta name="twitter:card" content="summary_large_image" />
    <Meta name="twitter:title" content="Muhamad Matin | Full-Stack Web Developer Portfolio" />
    <Meta name="twitter:description" content="Muhamad Matin is a full-stack web developer specializing in Nuxt.js, Laravel, and Vue.js. Explore his projects and achievements." />
    <Meta name="twitter:image" :content="`${route}/images/meta/thumbnail2.webp`" />
    <Meta name="twitter:creator" content="@MuhamadMatin" />
  </Head>
  <main class="bg-black text-text font-helvetica lg:overflow-auto scrollbar-hide">
    <NuxtPage />
  </main>
</template>
