<script setup lang="ts">
import { webTechnologies } from "~/data/portfolio";
withDefaults(defineProps<{ standalone?: boolean }>(), { standalone: false });
</script>
<template>
  <section
    :class="{ 'route-section': standalone }"
    class="section about-section py-section max-md:py-section-mobile"
    id="about"
    aria-labelledby="about-heading"
  >
    <PageContainer>
      <p
        class="section-label m-0 mb-6 text-xs font-medium leading-normal text-accent"
      >
        About me
      </p>
      <SurfaceCard
        class="about-layout relative isolate grid grid-cols-2 items-start gap-12 overflow-hidden p-12 before:pointer-events-none before:absolute before:inset-0 before:z-0 before:bg-material before:bg-position-[left_bottom] before:bg-size-[auto_130%] before:bg-no-repeat before:opacity-82 before:content-[''] before:[mask-image:linear-gradient(90deg,black_0%,black_30%,transparent_62%)] max-lg:p-6 max-md:grid-cols-1 max-md:gap-6 max-md:px-6 max-md:py-6 max-md:before:bottom-auto max-md:before:h-80 max-md:before:bg-position-[left_top] max-md:before:bg-size-[auto_360px] max-md:before:opacity-60 max-md:before:[mask-image:linear-gradient(180deg,black_0%,black_35%,transparent_100%)] max-[375px]:px-6 max-[375px]:py-6"
      >
        <div class="about-introduction relative z-1">
          <SectionHeading
            :as="standalone ? 'h1' : 'h2'"
            class="section-heading text-section leading-[1.16] max-md:leading-[1.2]"
            id="about-heading"
          >
            A designer's eye.<br />A developer's mind.
          </SectionHeading>
          <p
            class="about-note m-0 mt-12 max-w-[28ch] text-base leading-normal text-muted max-md:mt-6"
          >
            From visual thinking to working interfaces.
          </p>
        </div>
        <div class="about-copy relative z-1">
          <p
            class="about-paragraph m-0 mb-6 max-w-[48ch] text-base leading-[1.6] last-of-type:mb-0"
          >
            <strong class="font-medium text-heading"
              >I'm Art Jazmines, a frontend and UI developer with a background
              in visual design.</strong
            >
            I bring both perspectives to the same question: how can this feel
            better to use?
          </p>
          <p
            class="about-paragraph m-0 mb-6 max-w-[48ch] text-base leading-[1.6] last-of-type:mb-0"
          >
            I turn ideas and visual designs into responsive websites, reusable
            components, and clear digital experiences. The details matter, from
            the rhythm of a layout to how an interface behaves in someone's
            hands.
          </p>
          <p
            class="about-paragraph m-0 mb-6 max-w-[48ch] text-base leading-[1.6] last-of-type:mb-0"
          >
            My work connects design and development, with a focus on structure,
            usability, and visual clarity.
          </p>
          <ul
            class="skills m-0 mt-6 flex list-none flex-wrap gap-3 p-0"
            aria-label="Skills"
          >
            <li
              class="skill rounded-card bg-raised px-3 py-1.5 text-xs leading-normal tracking-[0.03em] text-muted"
              v-for="skill in [...webTechnologies, 'Figma', 'Design systems']"
              :key="skill"
            >
              {{ skill }}
            </li>
          </ul>
        </div>
      </SurfaceCard>
    </PageContainer>
  </section>
</template>
