<script setup lang="ts">
withDefaults(defineProps<{ standalone?: boolean }>(), { standalone: false });
import { services } from "~/data/portfolio";
const section = ref<HTMLElement | null>(null);
const motionActive = useAmbientMotion(section);
</script>
<template>
  <section
    ref="section"
    :data-motion-active="motionActive"
    class="section group/services relative isolate pb-section before:pointer-events-none before:absolute before:inset-0 before:z-[-1] before:bg-digital-fire before:bg-cover before:bg-center before:bg-no-repeat before:opacity-65 before:content-[''] before:[mask-image:linear-gradient(transparent,black_12%,black_75%,transparent)] max-md:pb-section-mobile max-md:before:bg-position-[65%_center] max-md:before:opacity-48"
    :class="
      standalone ? 'route-section pt-section max-md:pt-section-mobile' : 'pt-0'
    "
    id="services"
    aria-labelledby="services-heading"
  >
    <ServicesEmbers />
    <PageContainer>
      <p
        class="section-label m-0 mb-6 text-xs font-medium leading-normal text-accent"
      >
        Services
      </p>
      <SectionHeading
        :as="standalone ? 'h1' : 'h2'"
        class="section-heading"
        id="services-heading"
      >
        Good ideas deserve<br />better interfaces.
      </SectionHeading>
      <p
        class="section-intro m-0 mb-12 max-w-[54ch] text-base leading-[1.56] text-muted"
      >
        A considered approach to how your brand looks, how your product works,
        and how the two come together.
      </p>
      <div
        class="service-grid grid grid-cols-2 gap-6 max-md:grid-cols-1"
      >
        <ServiceCard
          v-for="service in services"
          :key="service.title"
          :service="service"
        />
      </div>
    </PageContainer>
  </section>
</template>
