<script setup lang="ts">
// Fixed values keep server/client rendering identical and distribute the fire naturally.
const embers = [
  [4, 13, -7, 42, 4],
  [12, 18, -14, -24, 6],
  [21, 15, -4, 50, 4],
  [31, 20, -17, -38, 4],
  [40, 14, -9, 28, 6],
  [49, 17, -2, -45, 4],
  [57, 12, -8, 32, 6],
  [65, 19, -15, -30, 4],
  [74, 16, -5, 46, 6],
  [83, 14, -11, -35, 4],
  [91, 18, -3, 26, 6],
  [97, 21, -16, -50, 4],
  [8, 22, -19, 60, 4],
  [27, 16, -12, -20, 4],
  [53, 20, -10, 35, 4],
  [69, 15, -6, -45, 4],
  [79, 23, -18, 40, 4],
  [94, 17, -13, -28, 4],
] as const;
</script>
<template>
  <div
    class="section-embers pointer-events-none absolute inset-0 z-[-1] overflow-hidden [container-type:size] [mask-image:linear-gradient(transparent,black_12%,black_88%,transparent)] motion-reduce:hidden"
    aria-hidden="true"
  >
    <span
      class="ember absolute bottom-[-1rem] left-(--ember-x) size-(--ember-size) rounded-full bg-ember opacity-0 shadow-[0_0_12px_var(--color-ember)] animate-[ember-rise_var(--ember-duration)_linear_var(--ember-delay)_infinite,ember-sway_calc(var(--ember-duration)/3)_ease-in-out_var(--ember-delay)_infinite_alternate] [animation-play-state:paused] nth-[3n]:bg-pink nth-[3n]:shadow-[0_0_12px_var(--color-pink)] group-data-[motion-active=true]/services:[animation-play-state:running] max-md:nth-[n+13]:hidden"
      v-for="([x, duration, delay, drift, size], index) in embers"
      :key="index"
      :style="{
        '--ember-x': `${x}%`,
        '--ember-duration': `${duration}s`,
        '--ember-delay': `${delay}s`,
        '--ember-drift': `${drift}px`,
        '--ember-size': `${size}px`,
      }"
    />
  </div>
</template>
