<script setup lang="ts">
import { services } from "~/data/portfolio";
defineProps<{ service: (typeof services)[number] }>();
</script>
<template>
  <SurfaceCard
    as="article"
    class="service-card relative isolate flex min-w-0 flex-col items-start overflow-hidden p-6 nth-2:[--bloom-a:76_81_171] nth-2:[--bloom-b:102_62_139] nth-3:[--bloom-a:66_58_136] nth-3:[--bloom-b:161_75_151] nth-4:[--bloom-a:51_69_155] nth-4:[--bloom-b:125_99_182] before:pointer-events-none before:absolute before:inset-0 before:z-0 before:-scale-x-100 before:bg-material before:bg-no-repeat before:bg-position-[left_bottom] before:bg-size-[auto_190%] before:opacity-60 before:content-[''] before:[mask-image:linear-gradient(90deg,black_0%,black_15%,transparent_92%)] nth-2:before:bg-size-[auto_220%] nth-2:before:bg-position-[left_45%] nth-2:before:hue-rotate-[14deg] nth-3:before:bg-size-[auto_165%] nth-3:before:bg-position-[left_top] nth-3:before:-scale-y-100 nth-3:before:hue-rotate-[-8deg] nth-4:before:bg-size-[auto_260%] nth-4:before:bg-position-[left_55%] nth-4:before:hue-rotate-[-12deg] max-md:px-6 max-md:py-6 max-md:before:opacity-42 max-[375px]:px-6 max-[375px]:py-6"
  >
    <h3
      class="service-title relative z-1 m-0 mb-3 font-body text-2xl font-bold leading-[1.4] tracking-[0.025em] text-heading"
    >
      {{ service.title }}
    </h3>
    <p
      class="service-description relative z-1 m-0 mb-6 max-w-[48ch] text-base leading-[1.56] text-muted"
    >
      {{ service.description }}
    </p>
    <span
      class="deliverables relative z-1 mt-auto font-body text-xs font-normal leading-normal tracking-[0.045em] text-accent"
      >{{ service.deliverables }}</span
    >
  </SurfaceCard>
</template>
