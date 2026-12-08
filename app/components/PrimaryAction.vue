<script setup lang="ts">
defineOptions({ inheritAttrs: false });
withDefaults(
  defineProps<{
    to?: string;
    href?: string;
    type?: "button" | "submit" | "reset";
  }>(),
  { type: "button" },
);
const RouterLink = resolveComponent("NuxtLink");
const { attributes, classes } = useUtilityClasses(
  "button inline-flex min-h-12 cursor-pointer items-center justify-center rounded-card border-0 bg-primary-action px-6 py-3 font-body text-base font-bold leading-[1.4] tracking-normal whitespace-nowrap text-heading shadow-action outline-none transition-[background,transform,box-shadow] duration-200 hover:-translate-y-px hover:bg-primary-hover hover:shadow-action-hover focus-visible:bg-none focus-visible:bg-button-focus active:translate-y-0.5 active:shadow-action-active disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none",
);
</script>
<template>
  <component
    :is="to ? RouterLink : href ? 'a' : 'button'"
    v-bind="attributes()"
    :to="to"
    :href="href"
    :type="!to && !href ? type : undefined"
    :class="classes()"
    ><slot
  /></component>
</template>
