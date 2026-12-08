<script setup lang="ts">
withDefaults(defineProps<{ standalone?: boolean }>(), { standalone: false });
import { projects } from "~/data/portfolio";
</script>
<template>
  <section
    :class="
      standalone ? 'route-section pt-section max-md:pt-section-mobile' : 'pt-0'
    "
    class="section portfolio-section pb-section max-md:pb-section-mobile"
    id="portfolio"
    aria-labelledby="portfolio-heading"
  >
    <PageContainer>
      <p
        class="section-label m-0 mb-6 text-xs font-medium leading-normal text-accent"
      >
        Portfolio
      </p>
      <SectionHeading
        :as="standalone ? 'h1' : 'h2'"
        class="section-heading"
        id="portfolio-heading"
      >
        Selected work.<br />Made to be used.
      </SectionHeading>
      <p
        class="section-intro m-0 mb-12 max-w-[54ch] text-base leading-[1.56] text-muted"
      >
        Learning experiences, editorial platforms, and websites that bring
        design and development together.
      </p>
      <div
        class="project-grid grid grid-cols-12 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1"
      >
        <ProjectCard
          v-for="project in projects"
          :key="project.title"
          :project="project"
        />
      </div>
    </PageContainer>
  </section>
</template>
