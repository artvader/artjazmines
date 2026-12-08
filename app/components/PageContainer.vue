<script setup lang="ts">
defineOptions({ inheritAttrs: false });
withDefaults(defineProps<{ as?: "div" | "section" | "main" }>(), { as: "div" });
const { attributes, classes } = useUtilityClasses(
  "container mx-auto w-[min(var(--container-content),calc(100%_-_6rem))] max-lg:w-[calc(100%_-_3rem)]",
);
</script>
<template>
  <component :is="as" v-bind="attributes()" :class="classes()"
    ><slot
  /></component>
</template>
