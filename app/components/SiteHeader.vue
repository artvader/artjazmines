<script setup lang="ts">
import { navigation } from "~/data/portfolio";
import { brandLogo } from "~/data/brand";

const route = useRoute();
const headerNavigation = [{ label: "Home", path: "/" }, ...navigation];
const drawer = ref<HTMLDialogElement | null>(null);
const trigger = ref<HTMLButtonElement | null>(null);
const drawerOpen = ref(false);
const activeSection = ref("");
let observer: IntersectionObserver | undefined;
let desktop: MediaQueryList | undefined;
let disposed = false;

const target = (item: (typeof navigation)[number]) => item.path;
const isActive = (item: (typeof navigation)[number]) =>
  route.path === "/"
    ? item.path === "/"
      ? !activeSection.value || activeSection.value === "home"
      : activeSection.value === item.path.slice(1)
    : route.path.replace(/\/$/, "") === item.path;
function unlock() {
  if (!drawerOpen.value) return;
  drawerOpen.value = false;
  delete document.body.dataset.menuOpen;
}
function close(restoreFocus = true) {
  drawer.value?.close();
  unlock();
  if (restoreFocus) trigger.value?.focus({ preventScroll: true });
}
function open() {
  if (!drawer.value || drawerOpen.value) return;
  drawer.value.showModal();
  drawerOpen.value = true;
  document.body.dataset.menuOpen = "true";
}
function onBackdrop(event: MouseEvent) {
  if (!drawer.value || event.target !== drawer.value) return;
  const rect = drawer.value.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    close();
}
function trapFocus(event: KeyboardEvent) {
  if (event.key !== "Tab") return;
  const controls = drawer.value?.querySelectorAll<HTMLElement>(
    "a[href], button:not([disabled])",
  );
  const first = controls?.[0],
    last = controls?.[controls.length - 1];
  if (first && last && event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (
    first &&
    last &&
    !event.shiftKey &&
    document.activeElement === last
  ) {
    event.preventDefault();
    first.focus();
  }
}
async function observeSections() {
  observer?.disconnect();
  activeSection.value = "";
  await nextTick();
  if (disposed || route.path !== "/") return;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) activeSection.value = entry.target.id;
    },
    { rootMargin: "-20% 0px -60% 0px" },
  );
  document
    .querySelectorAll("main section[id]")
    .forEach((section) => observer?.observe(section));
}
function onDesktop(event: MediaQueryListEvent) {
  if (event.matches) close(false);
}
watch(
  () => route.fullPath,
  () => {
    close(false);
    void observeSections();
  },
);
const removeTransitionHook = useNuxtApp().hook("page:transition:finish", () => {
  void observeSections();
});
onMounted(() => {
  desktop = matchMedia("(min-width: 768px)");
  desktop.addEventListener("change", onDesktop);
  void observeSections();
});
onBeforeUnmount(() => {
  removeTransitionHook();
  disposed = true;
  close(false);
  observer?.disconnect();
  desktop?.removeEventListener("change", onDesktop);
});
</script>

<template>
  <header
    class="site-header sticky top-0 z-20 isolate bg-transparent before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-bottom-6 before:z-[-1] before:bg-header-tint before:backdrop-blur-xl before:content-[''] before:[mask-image:linear-gradient(black_10%,rgb(0_0_0_/_0.7)_65%,transparent)]"
  >
    <PageContainer
      class="header-inner flex h-16 items-center justify-between gap-12 max-md:h-auto max-md:min-h-16 max-md:flex-wrap max-md:gap-0"
    >
      <NuxtLink
        class="brand inline-flex shrink-0 items-center rounded-card outline-none focus-visible:bg-indigo focus-visible:text-heading"
        to="/"
        aria-label="Art Jazmines home"
        ><img
          class="brand-logo h-15 w-38 object-contain opacity-80 max-md:h-14 max-md:w-[142px]"
          :src="brandLogo"
          alt="Art Jazmines, fire A logo"
          width="176"
          height="70"
      /></NuxtLink>
      <nav
        class="site-nav desktop-nav flex items-center gap-3 max-lg:gap-0 max-md:hidden"
        aria-label="Main navigation"
      >
        <NuxtLink
          v-for="item in headerNavigation"
          :key="item.path"
          :to="target(item)"
          class="site-nav-link rounded-card px-3 py-3 text-base font-medium leading-[1.4] tracking-[0.025em] outline-none hover:bg-hover focus-visible:bg-indigo focus-visible:text-heading focus-visible:brightness-125 [&[aria-current]]:bg-raised [&[aria-current]]:text-heading"
          :aria-current="isActive(item) ? 'location' : undefined"
          >{{ item.label }}</NuxtLink
        >
      </nav>
      <button
        ref="trigger"
        class="nav-toggle size-11 min-h-11 cursor-pointer border-0 bg-transparent p-3 text-base font-bold tracking-normal outline-none hover:text-orchid focus-visible:bg-transparent focus-visible:text-pink-soft active:scale-[0.98] hidden max-md:block"
        type="button"
        aria-label="Open menu"
        aria-controls="mobile-navigation"
        :aria-expanded="drawerOpen"
        @click="open"
      >
        <svg
          class="nav-toggle-icon block size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
    </PageContainer>
    <dialog
      id="mobile-navigation"
      ref="drawer"
      class="menu-drawer fixed inset-0 m-0 ml-auto h-dvh max-h-none w-[min(22rem,calc(100%_-_3rem))] max-w-none overflow-y-auto overscroll-contain border-0 bg-surface p-6 text-body outline-none not-open:hidden open:flex open:flex-col backdrop:bg-[rgb(3_2_15_/_0.72)] backdrop:backdrop-blur-[4px]"
      aria-label="Navigation menu"
      @click="onBackdrop"
      @keydown="trapFocus"
      @close="unlock"
      @cancel.prevent="close()"
    >
      <div
        class="drawer-header flex shrink-0 items-center justify-between gap-6"
      >
        <span class="font-display text-2xl text-heading">Explore</span>
        <button
          class="nav-toggle size-11 min-h-11 cursor-pointer border-0 bg-transparent p-3 text-base font-bold tracking-normal outline-none hover:text-orchid focus-visible:bg-transparent focus-visible:text-pink-soft active:scale-[0.98] drawer-close block"
          type="button"
          aria-label="Close menu"
          autofocus
          @click="close()"
        >
          <svg
            class="nav-toggle-icon block size-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="m5 5 14 14M19 5 5 19" />
          </svg>
        </button>
      </div>
      <nav
        class="drawer-nav mt-12 flex shrink-0 flex-col gap-3"
        aria-label="Mobile navigation"
      >
        <NuxtLink
          v-for="item in headerNavigation"
          :key="item.path"
          :to="target(item)"
          class="drawer-link block rounded-card px-6 py-3 text-2xl outline-none hover:bg-raised hover:text-pink-soft focus-visible:bg-raised focus-visible:text-pink-soft focus-visible:brightness-125"
          :aria-current="isActive(item) ? 'location' : undefined"
          @click="close(false)"
          >{{ item.label }}</NuxtLink
        >
      </nav>
      <p class="drawer-tagline m-0 mt-auto shrink-0 pt-12 text-base text-muted">
        Design intuition.<br />Developer precision.
      </p>
    </dialog>
  </header>
</template>
