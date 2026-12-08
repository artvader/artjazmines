<script setup lang="ts">
import { navigation } from "~/data/portfolio";
import { brandLogo } from "~/data/brand";
const year = new Date().getFullYear();
</script>
<template>
  <footer class="site-footer border-t border-border-soft pt-6 pb-6 md:pt-6">
    <PageContainer>
      <div class="footer-top mb-6 flex items-start">
        <NuxtLink
          class="footer-brand inline-flex shrink-0 flex-col items-start rounded-card outline-none focus-visible:bg-indigo focus-visible:text-heading"
          to="/"
          aria-label="Art Jazmines home"
          ><img
            class="h-14 w-[142px] object-contain opacity-80 md:h-15 md:w-38"
            :src="brandLogo"
            alt="Art Jazmines, fire A logo"
            width="176"
            height="70"
            loading="lazy"
          />
          <span
            class="footer-tagline m-0 inline-block -translate-y-3 pl-3 text-xs text-muted"
            >Design intuition. Developer precision.</span
          >
        </NuxtLink>
      </div>
      <div
        class="footer-bottom flex flex-col flex-wrap items-start gap-6 text-xs leading-normal text-muted md:flex-row md:items-center md:justify-between md:gap-6"
      >
        <p class="m-0">&copy; {{ year }} Art Jazmines. Built with purpose.</p>
        <nav
          class="flex flex-wrap gap-6 pr-14 md:gap-6"
          aria-label="Footer navigation"
        >
          <NuxtLink
            class="footer-link rounded-card py-3 outline-none hover:text-heading focus-visible:bg-indigo focus-visible:text-heading"
            to="/"
            >Home</NuxtLink
          >
          <NuxtLink
            v-for="item in navigation"
            :key="item.path"
            :to="item.path"
            class="footer-link rounded-card py-3 outline-none hover:text-heading focus-visible:bg-indigo focus-visible:text-heading"
            >{{ item.label }}</NuxtLink
          >
        </nav>
      </div>
    </PageContainer>
    <BackToTop />
  </footer>
</template>
