<script setup lang="ts">
withDefaults(defineProps<{ standalone?: boolean }>(), { standalone: false });
const section = ref<HTMLElement | null>(null);
const motionActive = useAmbientMotion(section);
</script>
<template>
  <section
    ref="section"
    :data-motion-active="motionActive"
    :class="
      standalone ? 'route-section pt-section max-md:pt-section-mobile' : 'pt-0'
    "
    class="section contact-section group/contact relative isolate pb-section before:pointer-events-none before:absolute before:inset-0 before:z-[-1] before:bg-contact-texture before:bg-cover before:bg-position-[center_bottom] before:bg-no-repeat before:opacity-85 before:content-[''] before:[mask-image:linear-gradient(transparent,black_15%,black_88%,transparent)] max-md:pb-section-mobile max-md:before:bg-size-[auto_100%] max-md:before:opacity-65"
    id="contact"
    aria-labelledby="contact-heading"
  >
    <ContactWaves />
    <PageContainer>
      <p
        class="section-label m-0 mb-6 hidden text-xs font-medium leading-normal text-accent"
      >
        Contact
      </p>
      <SurfaceCard
        class="contact-layout grid grid-cols-[1.1fr_1fr] items-center gap-12 px-12 py-12 max-lg:p-6 max-md:grid-cols-1 max-md:gap-6 max-md:px-6 max-md:py-6 max-[375px]:px-6 max-[375px]:py-6"
      >
        <SectionHeading
          :as="standalone ? 'h1' : 'h2'"
          class="contact-heading mb-0 max-w-[13ch]"
          id="contact-heading"
        >
          Have a good idea?<br /><span class="text-heading"
            >Let's make it real.</span
          >
        </SectionHeading>
        <div class="contact-copy">
          <p
            class="contact-description m-0 mb-6 max-w-[36ch] text-base leading-[1.56] text-muted"
          >
            Have a website, app, or visual challenge in mind? Tell me what
            you're working on. Let's find a thoughtful way forward.
          </p>
          <ContactForm />
          <SocialLinks />
        </div>
      </SurfaceCard>
    </PageContainer>
  </section>
</template>
