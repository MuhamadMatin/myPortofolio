<script setup>
  definePageMeta({
    layout: 'custom',
  });

  useSeoMeta({
    title: 'Projects \u2014 Muhamad Matin | Full-Stack Web Developer',
    description: "Browse Muhamad Matin's web development projects, including SaaS platforms, Laravel apps, Nuxt.js applications, and interactive front-end tools.",
    keywords: 'Muhamad Matin projects, matin portfolio projects, Matin Laravel developer, Matin Nuxt.js projects, web development projects Indonesia, Muhammad Matin projects',
    ogTitle: 'Projects \u2014 Muhamad Matin | Full-Stack Web Developer',
    ogDescription: "Browse Muhamad Matin's web development projects including SaaS platforms, Laravel apps, and Nuxt.js applications.",
    ogType: 'website',
    ogUrl: 'https://www.muhamadmatin.my.id/projects',
    ogImage: 'https://www.muhamadmatin.my.id/images/meta/thumbnail2.webp',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Projects \u2014 Muhamad Matin | Full-Stack Web Developer',
    twitterDescription: "Browse Muhamad Matin's web development projects.",
    twitterImage: 'https://www.muhamadmatin.my.id/images/meta/thumbnail2.webp',
  });

  useHead({
    link: [{ rel: 'canonical', href: 'https://www.muhamadmatin.my.id/projects' }],
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Projects \u2014 Muhamad Matin',
        description: "Muhamad Matin's web development project portfolio.",
        url: 'https://www.muhamadmatin.my.id/projects',
        author: {
          '@type': 'Person',
          name: 'Muhamad Matin',
          url: 'https://www.muhamadmatin.my.id',
        },
      }),
    }],
  });

  const projects = ref([
    {
      name: 'NuxtSaAS',
      desk: 'A production-ready SaaS boilerplate built with Nuxt 4, designed to accelerate the launch of AI-powered products. It ships with Google Gemini-powered AI tools, Cloudinary image processing, Polar payment & subscription management, Better Auth (OAuth + email), and an edge-ready Turso (LibSQL) database via Prisma all wired with a freemium usage-limit system out of the box.',
      image: 'nuxt-saas.webp',
      // svg: ['logos:nuxt-icon', 'logos:tailwindcss-icon'],
      svg: ['Nuxt.svg', 'Prisma.svg', 'Better-Auth.svg', 'Polar.svg', 'SQLite.svg', 'Turso.svg', 'TailwindCSS.svg'],
      url: 'https://nuxtsaas.netlify.app',
      code: 'https://github.com/MuhamadMatin/nuxtSaas',
      status: 'Finished',
    },
    {
      name: 'Diservisin',
      desk: 'A collaborative inventory management system built to digitize service-record workflows for mobile phone repair counters. It replaces manual paper-based logging with a structured web platform, currently serving 3 counters with a roadmap to scale across 17+ branches.',
      image: 'diservisin.webp',
      // svg: ['logos:nuxt-icon', 'logos:tailwindcss-icon'],
      svg: ['Laravel.svg', 'Jquery.svg', 'DBeaver.svg', 'MySQL.svg', 'TailwindCSS.svg', 'CPanel.svg'],
      url: '',
      code: '',
      status: 'Finished',
    },
    {
      name: 'Cal-Count',
      desk: 'An interactive calculus visualization tool that transforms static presentation slides into a live, responsive web experience. Students can explore variables and functions through real-time graphs making complex calculus concepts more accessible and engaging for coursework.',
      image: 'calculus.webp',
      // svg: ['logos:nuxt-icon', 'logos:tailwindcss-icon'],
      svg: ['html.svg', 'javascript.svg', 'TailwindCSS.svg'],
      url: 'https://muhamadmatin.github.io/calculus',
      code: 'https://github.com/MuhamadMatin/calculus',
      status: 'Finished',
    },
    {
      name: 'Recipe Science',
      desk: 'A Laravel-based digital book platform built to rekindle reading habits. It features a curated book catalog powered by Livewire for seamless interactions, a MySQL database, and a clean TailwindCSS interface designed to lower the barrier to reading and grow an engaged reader community.',
      image: 'science.webp',
      // svg: ['logos:nuxt-icon', 'logos:tailwindcss-icon'],
      svg: ['Laravel.svg', 'Livewire.svg', 'DBeaver.svg', 'MySQL.svg', 'TailwindCSS.svg'],
      url: '',
      code: 'https://github.com/MuhamadMatin/laravelBooks',
      status: 'Finished',
    },
    {
      name: 'Online Exam Laravel 11',
      desk: 'A full-featured online examination platform built with Laravel 11 as part of the Build With Angga (BWA) curriculum. It supports question management, timed assessments, and result tracking backed by a MySQL database and styled with TailwindCSS.',
      image: 'exam.webp',
      // svg: ['logos:nuxt-icon', 'logos:tailwindcss-icon'],
      svg: ['Laravel.svg', 'DBeaver.svg', 'MySQL.svg', 'TailwindCSS.svg'],
      url: '',
      code: 'https://github.com/MuhamadMatin/BWAexamLaravel',
      status: 'Finished',
    },
    {
      name: 'Online Courses Laravel 11',
      desk: 'A comprehensive online learning platform built with Laravel 11 as part of the Build With Angga (BWA) curriculum. It covers course management, lesson progression, and student enrollment structured with a MySQL database and a responsive TailwindCSS interface.',
      image: 'course.webp',
      // svg: ['logos:nuxt-icon', 'logos:tailwindcss-icon'],
      svg: ['Laravel.svg', 'DBeaver.svg', 'MySQL.svg', 'TailwindCSS.svg'],
      url: '',
      code: 'https://github.com/MuhamadMatin/BWAcourseLaravel',
      status: 'Finished',
    },
    {
      name: 'Remake Image Search',
      desk: 'A rebuilt image search experience powered by the Pexels API, leveraging Nuxt modules including Nuxt Image, Nuxt Google Font, and Nuxt Security. It delivers a faster, more polished browsing experience with lazy-loaded high-quality photos and a modern UI.',
      image: 'image-remake.webp',
      // svg: ['logos:nuxt-icon', 'logos:tailwindcss-icon'],
      svg: ['Nuxt.svg', 'TailwindCSS.svg'],
      url: 'https://imagenuxt.netlify.app',
      code: 'https://github.com/MuhamadMatin/imageNuxt',
      status: 'Finished',
    },
    {
      name: 'Nuxt Blog',
      desk: 'A personal blog built with Nuxt Content, enabling markdown-driven posts with full-text search, category filtering, and a clean reading layout. It showcases content authoring with .md, .yml, and .json formats within the Nuxt.js ecosystem.',
      image: 'blog.webp',
      // svg: ['logos:nuxt-icon', 'logos:tailwindcss-icon'],
      svg: ['Nuxt.svg', 'TailwindCSS.svg'],
      url: 'https://blogwithnuxt.netlify.app',
      code: 'https://github.com/MuhamadMatin/learnNuxtBlog',
      status: 'Finished',
    },
    {
      name: 'Nuxt Weather',
      desk: 'A lightweight weather dashboard built with Nuxt, providing real-time weather data by city. It fetches live forecasts from a weather API and displays temperature, conditions, and location details in a clean, responsive interface.',
      image: 'weather.webp',
      // svg: ['logos:nuxt-icon', 'logos:tailwindcss-icon'],
      svg: ['Nuxt.svg', 'TailwindCSS.svg'],
      url: 'https://weathernwithuxt.netlify.app',
      code: 'https://github.com/MuhamadMatin/weatherNuxt',
      status: 'Finished',
    },
    {
      name: 'Typing Game',
      desk: 'An interactive typing speed game built with vanilla HTML, CSS, and JavaScript. It challenges users to type randomly generated words as fast and accurately as possible, tracking WPM and accuracy in real time to sharpen keyboard skills.',
      image: 'typing.webp',
      // svg: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript'],
      svg: ['HTML.svg', 'CSS.svg', 'JavaScript.svg'],
      url: 'https://muhamadmatin.github.io/TypingText',
      code: 'https://github.com/MuhamadMatin/TypingText',
      status: 'Finished',
    },
    {
      name: 'Image Search With Unsplash API',
      desk: 'A photo discovery app that integrates the Unsplash API to fetch and display a wide variety of high-quality images. Users can search by keyword and browse curated collections, all served through a minimal, focused interface built with HTML, CSS, and JavaScript.',
      image: 'image.webp',
      // svg: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript'],
      svg: ['HTML.svg', 'CSS.svg', 'JavaScript.svg'],
      url: 'https://muhamadmatin.github.io/ImageSearch',
      code: 'https://github.com/MuhamadMatin/ImageSearch',
      status: 'Finished',
    },
    {
      name: 'Color Generate',
      desk: 'A color palette generator that creates harmonious color schemes on demand. Users can generate, preview, and copy hex color values instantly built as a lightweight creative utility with HTML, CSS, and JavaScript.',
      image: 'color.webp',
      // svg: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript'],
      svg: ['HTML.svg', 'CSS.svg', 'JavaScript.svg'],
      url: 'https://muhamadmatin.github.io/colorGenerate',
      code: 'https://github.com/MuhamadMatin/colorGenerate',
      status: 'Finished',
    },
    {
      name: 'Code Editor',
      desk: 'A browser-based code editor that provides a live HTML/CSS/JavaScript playground no installation required. It offers an instant preview panel, making it a handy tool for quick prototyping and front-end experimentation.',
      image: 'code.webp',
      // svg: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript'],
      svg: ['HTML.svg', 'CSS.svg', 'JavaScript.svg'],
      url: 'https://muhamadmatin.github.io/CodeEditor',
      code: 'https://github.com/MuhamadMatin/CodeEditor',
      status: 'Finished',
    },
    {
      name: 'QR Generate',
      desk: 'A QR code generator that converts any text or URL into a scannable QR image using the goqr.me API. Users can enter their input and instantly download the generated code built with plain HTML, CSS, and JavaScript.',
      image: 'qr.webp',
      // svg: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript'],
      svg: ['HTML.svg', 'CSS.svg', 'JavaScript.svg'],
      url: 'https://muhamadmatin.github.io/GenerateQR',
      code: 'https://github.com/MuhamadMatin/GenerateQR',
      status: 'Finished',
    },
  ]);
</script>

<template>
  <NuxtLayout name="custom">
    <div v-for="project in projects" :key="project">
      <span class="relative">
        <NuxtImg :src="`/images/projects/${project.image}`" alt="achievement image" :custom="true" v-slot="{ src, isLoaded, imgAttrs }">
          <img v-if="isLoaded" v-bind="imgAttrs" :src="src" class="w-full rounded-md" loading="lazy" />

          <div v-else class="w-full h-48 md:h-52 lg:h-64 rounded-md animate-pulse bg-[hsl(200,20%,70%)]" />
        </NuxtImg>
        <p v-if="project.status == 'Finished'" class="absolute bottom-0 left-0 px-4 py-2 text-sm font-medium duration-100 bg-gray-900 rounded-tr-lg cursor-pointer rounded-bl-md gap-x-1 md:py-2 md:px-5 hover:text-white hover:bg-gray-800">
          {{ project.status }}
        </p>
        <p v-else class="absolute bottom-0 left-0 px-4 py-2 text-sm font-medium text-teal-400 duration-100 bg-gray-900 rounded-tr-lg cursor-pointer rounded-bl-md gap-x-1 md:py-2 md:px-5 hover:text-teal-300 hover:bg-gray-800">
          {{ project.status }}
        </p>
      </span>
      <div>
        <div class="flex justify-between mt-2">
          <h1 class="text-xl font-semibold text-white transition-all duration-200 cursor-pointer hover:text-teal-300">
            {{ project.name }}
          </h1>
          <span class="flex gap-x-2 ms-3">
            <NuxtLink v-if="project.url" class="group" :to="`${project.url}`" target="blank">
              <Icon class="inline-block w-6 h-6 duration-100 group-hover:text-white" name="hugeicons:internet" />
            </NuxtLink>
            <NuxtLink v-if="project.code" class="group" :to="`${project.code}`" target="blank">
              <Icon class="inline-block w-6 h-6 duration-100 group-hover:text-white" name="mdi:github" />
            </NuxtLink>
          </span>
        </div>
        <p class="text-sm md:text-base">
          {{ project.desk }}
        </p>
        <div class="flex flex-wrap gap-3 mt-2">
          <span class="flex flex-row items-center px-4 py-2 text-sm font-medium duration-100 bg-gray-900 rounded-full cursor-pointer gap-x-1 md:py-2 md:px-5 hover:text-white hover:bg-gray-800" v-for="svg in project.svg" :key="svg">
            <img loading="lazy" class="w-6 h-6" :src="`/svg/${svg}`" alt="icon svg" />
            <p>{{ svg.replace('.svg', '') }}</p>
          </span>
        </div>
      </div>
    </div>
    <div class="mx-auto md:grid md:col-span-2">
      <NuxtLink
        class="flex justify-center px-12 py-2 mb-5 space-x-2 text-sm font-medium align-middle duration-100 bg-gray-900 rounded-full cursor-pointer justify-items-center group lg:px-15 lg:py-4 hover:text-white hover:bg-gray-800 w-fit lg:text-base gap-x-1"
        to="/">
        <Icon class="inline-block w-5 h-5 duration-100 group-hover:text-teal-500 group-hover:-translate-x-2" name="pajamas:go-back" />
        All done, let's back
      </NuxtLink>
    </div>
  </NuxtLayout>
</template>
