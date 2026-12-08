<template>
  <section
    class="hero-shell relative isolate before:pointer-events-none before:absolute before:inset-0 before:z-0 before:bg-hero-art before:bg-cover before:bg-center before:bg-no-repeat before:opacity-85 before:content-[''] before:[mask-image:linear-gradient(black_75%,transparent)] max-md:before:bg-position-[58%_top] max-md:before:bg-size-[auto_900px] max-md:before:opacity-72 max-md:before:[mask-image:linear-gradient(black_40%,rgb(0_0_0_/_0.35)_65%,transparent_95%)]"
    id="home"
    aria-labelledby="hero-heading"
  >
    <PageContainer
      class="hero relative isolate z-1 grid min-h-[720px] grid-cols-[1.03fr_0.97fr] items-center gap-6 min-[1800px]:min-h-[760px] max-lg:min-h-[660px] max-md:min-h-0 max-md:grid-cols-1 max-md:gap-0"
    >
      <div
        class="hero-copy relative z-1 py-12 max-md:row-start-2 max-md:py-6"
      >
        <p
          class="eyebrow m-0 mb-3 font-body text-xs font-medium leading-normal tracking-[0.045em] text-muted max-md:max-w-[32ch]"
        >
          Creative developer · Visual designer
        </p>
        <h1
          id="hero-heading"
          class="hero-heading m-0 mb-3 max-w-[10ch] font-display text-[clamp(3.75rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-normal text-heading max-md:text-[clamp(3.25rem,14vw,4.25rem)] max-[375px]:text-[3rem]"
        >
          Let's Build<br />Apps<br /><span
            class="hero-heading-accent inline-block pb-[3px] text-pink"
            >Better.</span
          >
        </h1>
        <p
          class="hero-tagline m-0 mb-3 text-2xl leading-[1.4] tracking-[0.02em] text-body"
        >
          Design intuition. Developer precision.
        </p>
        <p
          class="hero-description m-0 mb-12 max-w-[37ch] text-base leading-[1.56] text-muted max-md:max-w-[36ch]"
        >
          Thoughtful interfaces. Purposeful design. From the first idea to the
          details that make it work.
        </p>
        <div class="hero-actions flex flex-wrap items-center gap-3">
          <PrimaryAction to="/portfolio">View portfolio</PrimaryAction
          ><NuxtLink
            class="text-link inline-flex min-h-12 items-center justify-center rounded-card bg-secondary-action px-6 py-3 text-base font-bold leading-[1.4] tracking-normal whitespace-nowrap outline-none transition-[background,transform] duration-180 hover:bg-none hover:bg-secondary-hover hover:text-heading focus-visible:bg-none focus-visible:bg-secondary-focus focus-visible:text-heading active:translate-y-px motion-reduce:transition-none max-[375px]:px-3"
            to="/contact"
            >Get in touch</NuxtLink
          >
        </div>
      </div>
      <BadgeStage />
    </PageContainer>
  </section>
</template>
