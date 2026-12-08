<script setup lang="ts">
import { careerStats } from "~/data/portfolio";
</script>
<template>
  <PageContainer
    as="section"
    class="stats-section pt-6"
    aria-label="Career in numbers"
  >
    <dl
      class="stats-grid m-0 grid grid-cols-3 gap-6 max-md:grid-cols-1"
    >
      <SurfaceCard
        v-for="stat in careerStats"
        :key="stat.label"
        class="stat flex min-w-0 flex-col px-6 py-6 nth-2:[--bloom-a:64_59_140] nth-2:[--bloom-b:145_77_151] nth-3:[--bloom-a:53_66_157] nth-3:[--bloom-b:113_91_167] max-lg:p-6 max-md:grid max-md:grid-cols-[4.5rem_minmax(0,1fr)] max-md:items-center max-md:gap-6 max-[375px]:gap-6"
      >
        <dt
          class="stat-label font-body text-base font-medium leading-normal tracking-[0.025em] text-body max-md:col-start-2 max-md:row-start-1"
        >
          {{ stat.label
          }}<span
            class="stat-detail mt-1.5 hidden text-xs font-normal text-muted"
            >{{ stat.detail }}</span
          >
        </dt>
        <dd
          class="stat-value order-first m-0 mb-3 font-display text-section font-bold leading-[1.1] tracking-normal text-heading max-lg:text-stat"
        >
          {{ stat.value }}
        </dd>
      </SurfaceCard>
    </dl>
  </PageContainer>
</template>
