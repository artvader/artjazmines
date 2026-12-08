<script setup lang="ts">
import type { TransitionProps } from "vue";

const transition: TransitionProps = {
  mode: "out-in",
  appear: false,
  enterFromClass: "opacity-0 translate-y-3 motion-reduce:translate-y-0",
  enterActiveClass:
    "transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none",
  enterToClass: "opacity-100 translate-y-0",
  leaveFromClass: "opacity-100",
  leaveActiveClass:
    "transition-opacity duration-200 ease-out motion-reduce:transition-none",
  leaveToClass: "opacity-0",
};
useHead({
  htmlAttrs: {
    class:
      "scroll-smooth scroll-pt-20 text-[16px] [color-scheme:dark] motion-reduce:scroll-auto",
  },
  bodyAttrs: {
    class:
      "m-0 bg-studio font-body text-base font-normal leading-normal tracking-[0.045em] text-body [-webkit-tap-highlight-color:transparent] data-[menu-open=true]:overflow-hidden data-[badge-cursor=grab]:cursor-grab data-[badge-cursor=grabbing]:cursor-grabbing",
  },
});
function focusContent() {
  document.querySelector<HTMLElement>("#main-content")?.focus();
}
</script>
<template>
  <NuxtRouteAnnouncer />
  <button
    class="skip-link fixed top-0 left-4 z-100 -translate-y-[150%] cursor-pointer border-0 bg-surface p-4 outline-none focus-visible:translate-y-0 focus-visible:bg-indigo focus-visible:text-heading"
    type="button"
    @click="focusContent"
  >
    Skip to content
  </button>
  <SiteHeader />
  <main id="main-content" class="main-content outline-none" tabindex="-1">
    <NuxtPage :transition="transition" />
  </main>
  <SiteFooter />
</template>
