<script setup lang="ts">
import type { NuxtError } from "#app";
useHead({
  htmlAttrs: {
    class:
      "scroll-smooth scroll-pt-20 text-[16px] [color-scheme:dark] motion-reduce:scroll-auto",
  },
  bodyAttrs: {
    class:
      "m-0 bg-studio font-body text-base font-normal leading-normal tracking-[0.045em] text-body [-webkit-tap-highlight-color:transparent] data-[menu-open=true]:overflow-hidden data-[badge-cursor=grab]:cursor-grab data-[badge-cursor=grabbing]:cursor-grabbing",
  },
});
const props = defineProps<{ error: NuxtError }>();
useSeoMeta({
  title: "Page not found | Art Jazmines",
  robots: "noindex, follow",
});
</script>
<template>
  <PageContainer as="main" class="error-page py-section">
    <p
      class="section-label m-0 mb-6 text-xs font-medium leading-normal text-accent"
    >
      {{ props.error.statusCode }}
    </p>
    <SectionHeading as="h1">
      {{
        props.error.statusCode === 404
          ? "This page is elsewhere."
          : "Something interrupted the page."
      }}
    </SectionHeading>
    <PrimaryAction href="/">Return home</PrimaryAction>
  </PageContainer>
</template>
