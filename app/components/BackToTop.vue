<script setup lang="ts">
const visible = ref(false);
const update = () => {
  visible.value = window.scrollY > 400;
};
function goToTop() {
  document
    .querySelector<HTMLElement>("#main-content")
    ?.focus({ preventScroll: true });
  window.scrollTo({
    top: 0,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
onMounted(() => {
  update();
  window.addEventListener("scroll", update, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", update));
</script>
<template>
  <button
    v-if="visible"
    class="back-to-top fixed right-6 bottom-[calc(1.5rem_+_env(safe-area-inset-bottom,0px))] z-15 grid size-12 cursor-pointer place-items-center rounded-full border-0 bg-indigo p-0 text-heading shadow-[0_6px_24px_rgb(0_0_0_/_0.25)] outline-none transition-[background,transform] duration-180 hover:-translate-y-0.5 hover:bg-button-hover-top focus-visible:bg-button-focus focus-visible:text-pink-soft motion-reduce:transition-none [body[data-menu-open=true]_&]:invisible"
    type="button"
    aria-label="Back to top"
    title="Back to top"
    @click="goToTop"
  >
    <svg
      class="back-to-top-icon block"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M12 19V5m-7 7 7-7 7 7" />
    </svg>
  </button>
</template>
