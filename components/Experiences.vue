<script setup>
  const experiences = ref([
    {
      since: 'Jan 2026 - Now',
      position: 'Part-time Web Progammer',
      place: 'PT Digital Solusi Master',
      description: "Continuing contributions as a part-time web programmer at PT Digital Solusi Master, building and maintaining internal web systems with Laravel and jQuery. Responsible for feature development, bug fixes, and database management, ensuring stable and performant delivery of ongoing client projects.",
      // languages: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript', 'logos:php', 'logos:laravel', 'logos:java', 'logos:flutter'],
      languages: ['Laravel.svg', 'Jquery.svg', 'Bootstrap.svg', 'MySQL.svg', 'DBeaver.svg', 'Gitlab.svg'],
    },
    {
      since: 'Nov 2024 - Apr 2025',
      position: 'Internship Web Developer',
      place: 'PT Digital Solusi Master',
      description: "Developed and maintained web-based systems using Laravel, jQuery, and Bootstrap as part of a collaborative engineering team. Contributed to feature implementation, database design with MySQL, and code reviews via GitLab, gaining hands-on experience in professional software delivery workflows within an enterprise IT environment.",
      // languages: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript', 'logos:php', 'logos:laravel', 'logos:java', 'logos:flutter'],
      languages: ['Laravel.svg', 'Jquery.svg', 'Bootstrap.svg', 'MySQL.svg', 'DBeaver.svg', 'Gitlab.svg'],
    },
    {
      since: 'Jul 2024 - Nov 2024',
      position: 'Full Stack Developer',
      place: 'Samagaha Creative Digital',
      description:
        "Built and delivered full-stack web solutions using Laravel and TailwindCSS, adhering to established coding standards and documentation practices. Conducted end-to-end testing to verify functionality and performance, while applying UI/UX principles to produce clean, user-centered interfaces that met client requirements.",
      // languages: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript', 'logos:php', 'logos:laravel', 'logos:java', 'logos:flutter'],
      languages: ['Laravel.svg', 'TailwindCSS.svg', 'MySQL.svg', 'DBeaver.svg', 'Github.svg'],
    },
    {
      since: 'Jan 2023 - Apr 2023',
      position: 'Internship Frond-End Developer',
      place: 'PT Redbuzz Mediatama',
      description:
        "Built responsive front-end interfaces using Vue.js, Nuxt.js, jQuery, and Bootstrap as part of a production development team. Handled DOM manipulation, event-driven interactions, and cross-device layout implementation. Applied UI/UX best practices to ensure consistent, intuitive, and visually coherent user experiences across delivered projects.",
      // languages: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript', 'logos:jquery', 'logos:bootstrap', 'logos:vue', 'logos:nuxt-icon'],
      languages: ['HTML.svg', 'CSS.svg', 'JavaScript.svg', 'Jquery.svg', 'Bootstrap.svg', 'Vue.svg', 'Nuxt.svg', 'Gitlab.svg'],
    },
  ]);

  const builds = ref([
    {
      languages: {
        icons: ['Vue.svg', 'Nuxt.svg', 'TailwindCSS.svg', 'Laravel.svg', 'MySQL.svg', 'DBeaver.svg', 'VSCode.svg', 'Github.svg', 'Gitlab.svg'],
        // texts: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'TailwindCSS', 'Vue', 'Nuxt', 'PHP', 'Lavavel'],
      },
    },
  ]);
</script>

<template>
  <div class="mb-10" v-for="experience in experiences" :key="experience">
    <header class="text-xl font-bold text-white">{{ experience.position }}</header>
    <h2 class="text-white">{{ experience.place }}</h2>
    <h3 class="text-sm text-white">{{ experience.since }}</h3>
    <p class="my-3 lg:my-2.5">
      {{ experience.description }}
    </p>
    <div class="flex flex-wrap gap-3 mt-2">
      <span class="flex flex-row items-center px-4 py-2 text-sm font-medium duration-100 bg-gray-900 rounded-full cursor-pointer gap-x-1 md:py-2 md:px-5 hover:text-white hover:bg-gray-800" v-for="icon in experience.languages" :key="icon">
        <img loading="lazy" class="w-6 h-6" :src="`svg/${icon}`" alt="icon svg" />
        <p>{{ icon.replace('.svg', '') }}</p>
      </span>
      <!-- <p v-for="language in experience.language" :key="language" class="px-2 py-3 text-white bg-gray-900 rounded-md">{{ language }}</p> -->
      <!-- <Icon class="w-6 h-6" v-for="language in experience.languages" :key="language" :name="`${language}`" /> -->
    </div>
  </div>
  <div v-for="build in builds" :key="build">
    <p>What do I use to build client websites</p>
    <!-- <p v-for="language in exp.language" :key="language" class="px-2 py-3 text-white bg-gray-900 rounded-md">{{ language }}</p> -->
    <div class="flex flex-wrap gap-3 mt-3">
      <span class="flex flex-row items-center px-4 py-2 text-sm font-medium duration-100 bg-gray-900 rounded-full cursor-pointer gap-x-1 md:py-2 md:px-5 hover:text-white hover:bg-gray-800" v-for="icon in build.languages.icons" :key="icon">
        <img loading="lazy" class="w-6 h-6" :src="`svg/${icon}`" alt="icon svg" />
        <p>{{ icon.replace('.svg', '') }}</p>
      </span>
    </div>
  </div>
</template>
