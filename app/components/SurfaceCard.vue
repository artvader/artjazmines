<script setup lang="ts">
defineOptions({ inheritAttrs: false });
withDefaults(defineProps<{ as?: "div" | "article" }>(), { as: "div" });
const { attributes, classes } = useUtilityClasses(
  "surface-card rounded-card border border-card-edge bg-card [--bloom-a:62_67_157] [--bloom-b:149_83_169]",
);
</script>
<template>
  <component :is="as" v-bind="attributes()" :class="classes()"
    ><slot
  /></component>
</template>
