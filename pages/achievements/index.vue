<script setup>
definePageMeta({
  layout: "custom",
});

useSeoMeta({
  title: "Achievements | Muhamad Matin | Certifications & Awards",
  description:
    "Explore Muhamad Matin's professional certifications and achievements from Dicoding, HackerRank, Codepolitan, BuildWithAngga, and more.",
  keywords:
    "Muhamad Matin achievements, matin certifications, Matin Dicoding, Muhamad Matin HackerRank, Matin web developer certificates, Muhammad Matin portfolio",
  ogTitle: "Achievements | Muhamad Matin | Certifications & Awards",
  ogDescription:
    "Explore Muhamad Matin's professional certifications and achievements in web development.",
  ogType: "website",
  ogUrl: "https://www.muhamadmatin.my.id/achievements",
  ogImage: "https://www.muhamadmatin.my.id/images/meta/thumbnail2.webp",
  twitterCard: "summary_large_image",
  twitterTitle: "Achievements | Muhamad Matin | Certifications & Awards",
  twitterDescription:
    "Explore Muhamad Matin's professional certifications and achievements.",
  twitterImage: "https://www.muhamadmatin.my.id/images/meta/thumbnail2.webp",
});

useHead({
  link: [
    { rel: "canonical", href: "https://www.muhamadmatin.my.id/achievements" },
  ],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Achievements | Muhamad Matin",
        description:
          "Muhamad Matin's certifications and professional achievements.",
        url: "https://www.muhamadmatin.my.id/achievements",
        author: {
          "@type": "Person",
          name: "Muhamad Matin",
          url: "https://www.muhamadmatin.my.id",
        },
      }),
    },
  ],
});

const achievements = ref([
  {
    header: "Des 2025",
    name: "Seed Microgrant Award 2025",
    credential: "2428/LIT01/TUKS/2025",
    position: "3rd",
    category: "Product & Manufacturing Innovation",
    giver: "Telkom University Surabaya",
    image: "indodev.webp",
    url: "https://drive.google.com/file/d/1153-OxCFVGCq-TQjblNr-aY5YrQejXDR/view?usp=sharing",
    target: "_blank",
  },
  {
    header: "Okt 2024 - Okt 2027",
    name: "Memulai Pemrograman dengan Python",
    credential: "1RXY26K5MXVM",
    giver: "Dicoding",
    image: "phyton.webp",
    url: "https://www.dicoding.com/certificates/1RXY26K5MXVM",
    target: "_blank",
  },
  {
    header: "Okt 2024",
    name: "Problem Solving (Basic)",
    credential: "1ED5CE727AFE",
    giver: "HackerRank",
    image: "problem_solving.webp",
    url: "https://www.hackerrank.com/certificates/iframe/1ed5ce727afe",
    target: "_blank",
  },
  {
    header: "Sep 2024 - Sep 2027",
    name: "Belajar Dasar Data Science",
    credential: "GRX54N7K3P0M",
    giver: "Dicoding",
    image: "data_science.webp",
    url: "https://www.dicoding.com/certificates/4EXG7E7EEPRL",
    target: "_blank",
  },
  {
    header: "Sep 2024 - Sep 2027",
    name: "Belajar Dasar Structured Query Language (SQL)",
    credential: "GRX54N7K3P0M",
    giver: "Dicoding",
    image: "sql.webp",
    url: "https://www.dicoding.com/certificates/GRX54N7K3P0M",
    target: "_blank",
  },
  {
    header: "Sep 2024",
    name: "Full-Stack Web Development: Bikin Projek Ujian Online CBT",
    credential: "yc9v9inbwZ",
    giver: "BuildWithAngga",
    image: "cbt.webp",
    url: "error",
    target: "_self",
  },
  {
    header: "Sep 2024",
    name: "Laravel 11, Breeze, Spatie: Bikin Web Platform Online Course",
    credential: "We0axe6tcu",
    image: "course.webp",
    giver: "BuildWithAngga",
    url: "error",
    target: "_self",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Konsep AUTH dan implementasi di Express",
    credential: "73ZTSRL",
    giver: "Codepolitan",
    image: "expressauth.webp",
    url: "https://codepolitan.com/c/HDH1S8L",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Implementasi Relasi Database MongoDB di Express, Mongoose",
    credential: "C6DXHNW",
    giver: "Codepolitan",
    image: "mongoexpress.webp",
    url: "https://codepolitan.com/c/HDH1S8L",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Belajar Relasi Data di MongoDB (Database Relationship)",
    credential: "C6DXHNW",
    giver: "Codepolitan",
    image: "relasimongo.webp",
    url: "https://codepolitan.com/c/OLKON7Z",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Belajar Menggunakan MongoDB di JavaScript",
    credential: "C6DXHNW",
    giver: "Codepolitan",
    image: "jsmongo.webp",
    url: "https://codepolitan.com/c/YAUX6CC",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Belajar MongoDB",
    credential: "C6DXHNW",
    giver: "Codepolitan",
    image: "mongo.webp",
    url: "https://codepolitan.com/c/C6DXHNW",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Belajar GIT Untuk Progammer Pemula",
    credential: "GL3453805332",
    giver: "Gamelab Indonesia",
    image: "git.webp",
    url: "https://gamelab.id/certificate/GL3453805332",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Belajar RESTful dengan Express.js",
    credential: "PNFDGTU",
    giver: "Codepolitan",
    image: "restfull.webp",
    url: "https://codepolitan.com/c/PNFDGTU",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Belajar Dasar Express.js",
    credential: "84CTEYF",
    giver: "Codepolitan",
    image: "express.webp",
    url: "https://codepolitan.com/c/84CTEYF",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Belajar Dasar Node.js dan NPM",
    credential: "H2QTNAW",
    giver: "Codepolitan",
    image: "node.webp",
    url: "https://codepolitan.com/c/H2QTNAW",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Belajar VueJS 3",
    credential: "1WENAIV",
    giver: "Codepolitan",
    image: "vue3.webp",
    url: "https://codepolitan.com/c/1WENAIV",
    target: "_blank",
  },
  {
    header: "Jun 2024 - Jun 2027",
    name: "Belajar AJAX dan Web API",
    credential: "PCZ3FB0",
    giver: "Codepolitan",
    image: "ajax.webp",
    url: "https://codepolitan.com/c/PCZ3FB0",
    target: "_blank",
  },
  {
    header: "Mei 2024 - Mei 2027",
    name: "Belajar JavaScript DOM",
    credential: "ZWTUJWV",
    giver: "Codepolitan",
    image: "jsdom.webp",
    url: "https://codepolitan.com/c/ZWTUJWV",
    target: "_blank",
  },
  {
    header: "Mei 2024 - Mei 2027",
    name: "Belajar JavaScript",
    credential: "B9TTI3Z",
    giver: "Codepolitan",
    image: "js.webp",
    url: "https://codepolitan.com/c/B9TTI3Z",
    target: "_blank",
  },
  {
    header: "April 2024 - April 2027",
    name: "Belajar Bootstrap CSS Framework",
    credential: "K7OU1VU",
    giver: "Codepolitan",
    image: "bootstrap.webp",
    url: "https://codepolitan.com/c/K7OU1VU",
    target: "_blank",
  },
  {
    header: "April 2024 - April 2027",
    name: "Belajar Dasar CSS",
    credential: "RFTABOX",
    giver: "Codepolitan",
    image: "css.webp",
    url: "https://codepolitan.com/c/RFTABOX",
    target: "_blank",
  },
  {
    header: "April 2024 - April 2027",
    name: "Belajar Dasar HTML",
    credential: "KIE3AKG",
    giver: "Codepolitan",
    image: "html.webp",
    url: "https://codepolitan.com/c/KIE3AKG",
    target: "_blank",
  },
  {
    header: "March 2024 - March 2027",
    name: "Developer Clouder",
    credential: "ACCD0119700100008897",
    giver: "Alibaba Cloud",
    image: "developer_clouder.webp",
    url: "404",
    target: "",
  },
  {
    header: "September 2023 - September 2025",
    name: "Belajar Dasar Visualisasi Data",
    credential: "JMZV12J5RXN9",
    giver: "Dicoding",
    image: "logic_101.webp",
    url: "https://www.dicoding.com/certificates/JMZV12J5RXN9",
    target: "_blank",
  },
  {
    header: "August 2023 - August 2025",
    name: "Pengenalan Ke Logika Pemrograman (Progamming Logic 101)",
    credential: "0LZ0983QNZ65",
    giver: "Dicoding",
    image: "logic_101.webp",
    url: "https://www.dicoding.com/certificates/0LZ0983QNZ65",
    target: "_blank",
  },
  {
    header: "July 2023 - July 2025",
    name: "Memulai Dasar Pemrograman Untuk Menjadi Pengembang Software",
    credential: "MRZMQO0O3PYQ",
    giver: "Dicoding",
    image: "dasar_pengembangan_pemrograman.webp",
    url: "https://www.dicoding.com/certificates/MRZMQO0O3PYQ",
    target: "_blank",
  },
]);
</script>

<template>
  <NuxtLayout name="custom">
    <div class="mb-12" v-for="achievement in achievements" :key="achievement">
      <NuxtImg
        :src="`/images/achivments/${achievement.image}`"
        alt="achievement image"
        :custom="true"
        v-slot="{ src, isLoaded, imgAttrs }"
      >
        <img
          v-if="isLoaded"
          v-bind="imgAttrs"
          :src="src"
          class="w-full rounded-md"
          loading="lazy"
        />

        <div
          v-else
          class="w-full h-56 md:h-64 lg:h-80 rounded-md animate-pulse bg-[hsl(200,20%,70%)]"
        />
      </NuxtImg>

      <h1 class="mt-2 text-lg font-bold text-white">{{ achievement.name }}</h1>
      <span class="flex gap-2 mb-0.5 text-white font-semibold text-base">
        <p v-if="achievement.position">Position {{ achievement.position }}</p>
        <p v-if="achievement.category">
          || Category {{ achievement.category }}
        </p>
      </span>
      <h2 class="my-0.5 text-sm md:text-base">
        {{ achievement.giver }} || {{ achievement.header }}
      </h2>

      <NuxtLink
        class="flex justify-items-center group"
        :to="`${achievement.url}`"
        :target="`${achievement.target}`"
      >
        <h4 class="text-sm duration-200 md:text-base group-hover:text-teal-500">
          Credential {{ achievement.credential }}
        </h4>
        <Icon
          class="inline-block w-5 h-5 duration-200 group-hover:text-teal-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          name="tabler:arrow-up-right"
        />
      </NuxtLink>
    </div>

    <div class="mx-auto md:grid md:col-span-2">
      <NuxtLink
        class="flex items-center justify-center px-12 py-2 mb-5 space-x-2 text-sm font-medium align-middle duration-100 bg-gray-900 rounded-full cursor-pointer justify-items-center group lg:px-15 lg:py-4 hover:text-white hover:bg-gray-800 w-fit lg:text-base gap-x-1"
        to="/projects"
      >
        Finished? Let's see my projects
        <Icon
          class="inline-block w-6 h-6 duration-200 rotate-45 group-hover:text-teal-500 group-hover:translate-x-2"
          name="tabler:arrow-up-right"
        />
      </NuxtLink>
    </div>
  </NuxtLayout>
</template>
