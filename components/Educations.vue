<script setup>
  const educations = ref([
    {
      since: 'Sep 2025 - Now',
      position: 'Undergraduate student at TUS',
      place: 'Telkom University Surabaya',
      vocational: 'Informatics',
      description: "Currently pursuing a Bachelor's degree in Informatics at Telkom University Surabaya, deepening my understanding of computer science fundamentals, software engineering principles, and modern development practices. Actively applying prior industry experience to academic projects while exploring new areas including algorithms, system design, and backend development with Go.",
      languages: ['Go.svg'],
    },
    {
      since: 'Jun 2021 - Jun 2024',
      position: 'Graduate student at SMKTAG',
      place: 'SMK 17 Agustus 1945 Surabaya',
      vocational: 'Software Engineering',
      description:
        "Completed a three-year Software Engineering vocational program with a curriculum focused on building practical skills in application and web development. Gained hands-on experience with PHP, Java, JavaScript, Laravel, and Flutter, applying best practices to build efficient and maintainable projects. Participated in programming seminars and competitions that sharpened problem-solving skills through real-world case studies.",
      // languages: ['vscode-icons:file-type-html', 'vscode-icons:file-type-css', 'logos:javascript', 'logos:php', 'logos:laravel', 'logos:java', 'logos:flutter'],
      languages: ['HTML.svg', 'CSS.svg', 'JavaScript.svg', 'PHP.svg', 'Laravel.svg', 'Java.svg', 'Flutter.svg', 'MySQL.svg', 'Github.svg'],
    },
  ]);
</script>

<template>
  <div class="mb-10" v-for="education in educations" :key="education">
    <header class="text-xl font-bold text-white">{{ education.position }}</header>
    <h2 class="text-white">{{ education.place }}</h2>
    <h3 class="text-white">{{ education.vocational }}</h3>
    <h4 class="text-sm text-white">{{ education.since }}</h4>
    <p class="my-3 lg:my-2.5">
      {{ education.description }}
    </p>
    <div class="flex flex-wrap gap-3 mt-2">
      <span class="flex flex-row items-center px-4 py-2 text-sm font-medium duration-100 bg-gray-900 rounded-full cursor-pointer gap-x-1 md:py-2 md:px-5 hover:text-white hover:bg-gray-800" v-for="icon in education.languages" :key="icon">
        <img loading="lazy" class="w-6 h-6" :src="`svg/${icon}`" alt="icon svg" />
        <p>{{ icon.replace('.svg', '') }}</p>
      </span>
      <!-- <p v-for="language in experience.language" :key="language" class="px-2 py-3 text-white bg-gray-900 rounded-md">{{ language }}</p> -->
      <!-- <Icon class="w-6 h-6" v-for="language in experience.languages" :key="language" :name="`${language}`" /> -->
    </div>
  </div>
</template>
