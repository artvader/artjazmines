<script setup lang="ts">
// Two identical periods allow a seamless half-width translation without moving the texture.
function sinePath(amplitude: number, baseline: number, phase: number) {
  return Array.from({ length: 129 }, (_, index) => {
    const x = (index / 128) * 2400;
    const y = baseline + Math.sin((x / 1200) * Math.PI * 2 + phase) * amplitude;
    return `${index ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");
}
const waves = [
  {
    path: sinePath(42, 215, 0),
    duration: 18,
    delay: -6,
    className: "text-text-indigo opacity-65",
    reverse: false,
  },
  {
    path: sinePath(34, 250, 1.2),
    duration: 24,
    delay: -13,
    className: "text-orchid opacity-50",
    reverse: true,
  },
  {
    path: sinePath(26, 280, 2.4),
    duration: 30,
    delay: -20,
    className: "text-pink opacity-40",
    reverse: false,
  },
];
</script>

<template>
  <div
    class="contact-flow pointer-events-none absolute inset-0 z-[-1] overflow-hidden [mask-image:linear-gradient(transparent,black_18%,black_88%,transparent)]"
    aria-hidden="true"
  >
    <svg
      class="contact-wave absolute inset-y-0 left-0 h-full w-[200%] max-w-none drop-shadow-[0_0_4px_currentColor] animate-[contact-wave-flow_var(--wave-duration)_linear_var(--wave-delay)_infinite] [animation-play-state:paused] group-data-[motion-active=true]/contact:[animation-play-state:running] motion-reduce:animate-none motion-reduce:transform-none"
      :class="[
        wave.className,
        wave.reverse
          ? '[animation-direction:reverse]'
          : '[animation-direction:normal]',
      ]"
      v-for="(wave, index) in waves"
      :key="index"
      viewBox="0 0 2400 500"
      preserveAspectRatio="none"
      focusable="false"
      :style="{
        '--wave-duration': `${wave.duration}s`,
        '--wave-delay': `${wave.delay}s`,
        animationDirection: wave.reverse ? 'reverse' : 'normal',
      }"
    >
      <path
        :d="wave.path"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  </div>
</template>
