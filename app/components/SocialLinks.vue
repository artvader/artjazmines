<script setup lang="ts">
import { socials } from "~/data/portfolio";
</script>
<template>
  <nav
    class="socials mt-6 flex flex-wrap gap-x-6 gap-y-3"
    aria-label="Social profiles"
  >
    <a
      class="social-link rounded-card py-3 text-base outline-none hover:text-pink focus-visible:bg-indigo focus-visible:text-heading"
      v-for="social in socials"
      :key="social.href"
      :href="social.href"
      target="_blank"
      rel="noopener noreferrer"
      >{{ social.label }}</a
    >
  </nav>
</template>
