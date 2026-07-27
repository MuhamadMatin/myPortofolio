<script setup>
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
]);
</script>

<template>
  <div class="space-y-12">
    <div v-for="achievement in achievements" :key="achievement">
      <h2 class="font-bold text-white mb-0.5">{{ achievement.name }}</h2>
      <span class="flex gap-2 text-white mb-0.5 font-semibold text-base">
        <p v-if="achievement.position">Position {{ achievement.position }}</p>
        <p v-if="achievement.category">|| {{ achievement.category }}</p>
      </span>
      <h3 class="mb-0.5">
        {{ achievement.giver }} || {{ achievement.header }}
      </h3>
      <NuxtLink
        class="flex justify-items-center group"
        :to="`${achievement.url}`"
        :target="`${achievement.target}`"
      >
        <h4 class="duration-200 group-hover:text-teal-500">
          Credential {{ achievement.credential }}
        </h4>
        <Icon
          class="inline-block w-5 h-5 duration-200 group-hover:text-teal-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          name="tabler:arrow-up-right"
        />
        <!-- <NuxtImg  loading="lazy" src="../public/svg/arrow-up-right.svg" /> -->
      </NuxtLink>
    </div>
  </div>
  <NuxtLink
    class="flex flex-row items-center px-4 py-2 mx-auto mt-5 space-x-2 text-sm font-medium duration-100 bg-gray-900 rounded-full cursor-pointer gap-x-1 md:py-3 md:px-6 hover:text-white hover:bg-gray-800 group w-fit"
    to="/achievements"
  >
    Let's see my achievements
    <Icon
      class="inline-block w-6 h-6 duration-200 rotate-45 group-hover:text-teal-500 group-hover:translate-x-2"
      name="tabler:arrow-up-right"
    />
  </NuxtLink>
</template>
