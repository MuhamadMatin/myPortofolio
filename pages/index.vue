<script setup lang="ts">
  useSeoMeta({
    title: 'Muhamad Matin \u2014 Full-Stack Web Developer Portfolio',
    description: 'Muhamad Matin is a full-stack web developer specializing in Nuxt.js, Laravel, and Vue.js. Explore his portfolio of projects, achievements, and technical skills.',
    keywords: 'Muhamad Matin, matin, muhamad matin portfolio, Matin developer, Matin web developer, Muhammad Matin, portfolio matin, Nuxt.js developer, Laravel developer, Vue.js developer',
    ogTitle: 'Muhamad Matin \u2014 Full-Stack Web Developer Portfolio',
    ogDescription: 'Muhamad Matin is a full-stack web developer specializing in Nuxt.js, Laravel, and Vue.js. Explore his portfolio of projects, achievements, and technical skills.',
    ogType: 'website',
    ogUrl: 'https://www.muhamadmatin.my.id',
    ogImage: 'https://www.muhamadmatin.my.id/images/meta/thumbnail2.webp',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Muhamad Matin \u2014 Full-Stack Web Developer Portfolio',
    twitterDescription: 'Muhamad Matin is a full-stack web developer specializing in Nuxt.js, Laravel, and Vue.js.',
    twitterImage: 'https://www.muhamadmatin.my.id/images/meta/thumbnail2.webp',
  });

  useHead({
    link: [{ rel: 'canonical', href: 'https://www.muhamadmatin.my.id' }],
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Muhamad Matin',
        alternateName: 'Matin',
        url: 'https://www.muhamadmatin.my.id',
        jobTitle: 'Full-Stack Web Developer',
        knowsAbout: ['Nuxt.js', 'Laravel', 'Vue.js', 'Web Development', 'Full-Stack Development'],
        sameAs: ['https://github.com/MuhamadMatin'],
      }),
    }],
  });
</script>

<template>
  <NuxtLayout>
    <div class="inline-block">
      <section id="name" class="flex items-center h-[100dvh]">
        <Name />
      </section>
    </div>
    <div class="lg:overflow-auto scrollbar-hide">
      <!-- about -->
      <section id="about" class="my-24">
        <h1 class="sticky top-0 inline-block w-full py-4 mb-2 text-3xl font-semibold text-white mix-blend-difference backdrop-blur-sm md:text-4xl">Hi all👋</h1>
        <About />
      </section>
      <!-- experience -->
      <section id="experiences" class="my-24">
        <h1 class="sticky top-0 inline-block w-full py-4 mb-2 text-3xl font-semibold text-white mix-blend-difference backdrop-blur-sm md:text-4xl">Experience</h1>
        <Experiences />
      </section>
      <section id="educations" class="my-24">
        <h1 class="sticky top-0 inline-block w-full py-4 mb-2 text-3xl font-semibold text-white mix-blend-difference backdrop-blur-sm md:text-4xl">Education</h1>
        <Educations />
      </section>
      <!-- achievement -->
      <section id="achievements" class="my-24">
        <h1 class="sticky top-0 inline-block w-full py-4 mb-2 text-3xl font-semibold text-white mix-blend-difference backdrop-blur-sm md:text-4xl">Achievement</h1>
        <Achievements />
      </section>
      <!-- project -->
      <section id="projects" class="my-24">
        <h1 class="sticky top-0 z-10 inline-block w-full py-4 mb-2 text-3xl font-semibold text-white mix-blend-difference backdrop-blur-sm md:text-4xl">Project</h1>
        <Projects />
      </section>
      <!-- <footer /> -->
      <!-- addition -->
      <Additional />
      <!-- chip around -->
      <img class="hidden lg:block h-[7%] w-[7%]" src="/video/chip-unscreen.gif" alt="cip" />
    </div>
    <!-- chip around -->
    <img class="lg:hidden h-[15%] w-[15%] md:w-[5%] md:h-[5%]" src="/video/chip-unscreen.gif" alt="cip" />
  </NuxtLayout>
</template>
