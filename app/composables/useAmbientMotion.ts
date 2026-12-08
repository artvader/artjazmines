import type { Ref } from "vue";

/** Keep decorative motion idle when offscreen, hidden, or reduced motion is requested. */
export function useAmbientMotion(element: Ref<HTMLElement | null>) {
  const active = ref(false);
  let observer: IntersectionObserver | undefined;
  let preference: MediaQueryList | undefined;
  let visible = false;
  const update = () => {
    active.value = visible && !document.hidden && !preference?.matches;
  };
  onMounted(() => {
    preference = matchMedia("(prefers-reduced-motion: reduce)");
    observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      update();
    });
    if (element.value) observer.observe(element.value);
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
  });
  onBeforeUnmount(() => {
    observer?.disconnect();
    preference?.removeEventListener("change", update);
    document.removeEventListener("visibilitychange", update);
  });
  return active;
}
