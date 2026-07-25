<script setup>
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
  ]);
</script>

<template>
  <div class="space-y-12">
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
  </div>
  <NuxtLink class="flex flex-row items-center px-4 py-2 mx-auto my-5 space-x-2 text-sm font-medium duration-100 bg-gray-900 rounded-full cursor-pointer gap-x-1 md:py-3 md:px-6 hover:text-white hover:bg-gray-800 group w-fit" to="/projects">
    Let's see my projects
    <Icon class="inline-block w-6 h-6 duration-200 rotate-45 group-hover:text-teal-500 group-hover:translate-x-2" name="tabler:arrow-up-right" />
  </NuxtLink>
</template>
