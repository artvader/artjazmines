<script setup lang="ts">
import { projects } from "~/data/portfolio";
defineProps<{ project: (typeof projects)[number] }>();
</script>
<template>
  <SurfaceCard
    as="article"
    :id="project.id"
    class="project-card relative isolate col-auto flex min-w-0 scroll-mt-22 flex-col overflow-hidden shadow-[0_8px_24px_rgb(0_0_0_/_0.12)] transition-[transform,box-shadow] duration-300 ease-out hover:transform-[perspective(1200px)_rotateX(1.5deg)_rotateY(-1.5deg)] hover:shadow-[0_16px_40px_rgb(0_0_0_/_0.24)] focus-within:transform-[perspective(1200px)_rotateX(1.5deg)_rotateY(-1.5deg)] focus-within:shadow-[0_16px_40px_rgb(0_0_0_/_0.24)] active:transform-[perspective(1200px)_rotateX(1deg)_rotateY(-1deg)] after:pointer-events-none after:absolute after:inset-0 after:z-2 after:bg-[radial-gradient(ellipse_at_bottom_right,rgb(255_255_255_/_0.14),rgb(240_146_221_/_0.08)_25%,transparent_65%)] after:opacity-0 after:transition-opacity after:duration-300 after:content-[''] hover:after:opacity-100 focus-within:after:opacity-100 active:after:opacity-100 motion-reduce:transform-none motion-reduce:transition-none motion-reduce:after:transition-none nth-2:[--bloom-a:76_81_171] nth-2:[--bloom-b:102_62_139] nth-3:[--bloom-a:66_58_136] nth-3:[--bloom-b:161_75_151] nth-4:[--bloom-a:51_69_155] nth-4:[--bloom-b:125_99_182] nth-5:[--bloom-a:60_69_158] nth-5:[--bloom-b:117_94_159] nth-6:[--bloom-a:71_53_143] nth-6:[--bloom-b:164_89_158] nth-7:[--bloom-a:47_57_144] nth-7:[--bloom-b:139_66_153] lg:col-span-6 lg:nth-1:col-span-8 lg:nth-2:col-span-4 lg:nth-3:col-span-4 lg:nth-4:col-span-8"
    :class="
      project.wide
        ? 'project-wide col-span-full md:grid md:min-h-[440px] md:grid-cols-[1fr_1.1fr] md:items-center lg:col-span-full'
        : 'justify-between'
    "
  >
    <div
      class="project-copy relative z-1 px-6 pt-6"
      :class="{ 'md:pb-6': project.wide }"
    >
      <p
        class="project-category m-0 mb-3 text-xs leading-normal tracking-[0.045em] text-accent"
      >
        {{ project.category }}
      </p>
      <h3
        class="project-title m-0 mb-3 font-body text-2xl font-bold leading-[1.33] tracking-[0.02em] text-heading"
      >
        {{ project.title }}
      </h3>
      <p
        class="project-description m-0 mb-6 max-w-[58ch] text-base leading-[1.56] text-body"
      >
        {{ project.description }}
      </p>
      <p class="project-tech m-0 mb-6 text-xs leading-[1.6] text-muted">
        {{ project.tools }}
      </p>
      <a
        class="project-action inline-flex min-h-11 w-fit max-w-full items-center justify-center rounded-card bg-orchid/8 px-6 py-3 text-base font-bold leading-normal tracking-normal whitespace-nowrap text-pink-action outline-none transition-[background,color,transform] duration-180 hover:-translate-y-px hover:bg-orchid/16 hover:text-pink-action-hover focus-visible:bg-pink-focus focus-visible:text-pink-action-hover active:translate-y-px motion-reduce:transition-none"
        :href="project.href"
        target="_blank"
        rel="noopener noreferrer"
        >{{ project.action
        }}<span class="sr-only">: {{ project.title }}</span></a
      >
    </div>
    <a
      class="project-image group/project-preview isolate mt-12 ml-6 block w-[calc(100%_-_1.5rem)] self-end overflow-hidden rounded-tl-card bg-transparent p-0 shadow-[0_8px_24px_rgb(0_0_0_/_0.16)] outline-none focus-visible:bg-indigo max-md:mt-6"
      :href="project.href"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`${project.action}: ${project.title}`"
    >
      <img
        class="project-preview block aspect-[1.6] h-auto w-full object-cover object-top transition-opacity duration-300 group-focus-visible/project-preview:opacity-72 motion-reduce:transition-none"
        :class="{ 'md:aspect-[1.35] md:object-contain': project.wide }"
        :src="project.image"
        :alt="project.alt"
        width="1100"
        height="688"
        loading="lazy"
        decoding="async"
      />
    </a>
  </SurfaceCard>
</template>
