<script setup lang="ts">
defineOptions({ inheritAttrs: false });
withDefaults(defineProps<{ as?: "h1" | "h2" }>(), { as: "h2" });
const { attributes, classes } = useUtilityClasses(
  "section-heading m-0 mb-6 max-w-[17ch] font-body text-section font-bold leading-[1.16] tracking-normal text-heading max-md:leading-[1.2] max-[375px]:text-2xl",
);
</script>
<template>
  <component :is="as" v-bind="attributes()" :class="classes()"
    ><slot
  /></component>
</template>
