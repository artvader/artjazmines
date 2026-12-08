<script setup lang="ts">
const canvas = ref<HTMLCanvasElement | null>(null);
const status = ref<HTMLElement | null>(null);
let dispose: (() => void) | undefined;
let cancelled = false;
onMounted(async () => {
  const { createBadge } = await import("~/lib/badge");
  if (cancelled || !canvas.value || !status.value) return;
  dispose = createBadge({
    canvas: canvas.value,
    status: status.value,
    hero: canvas.value.closest(".hero"),
    badgeStage: canvas.value.closest(".badge-stage"),
    header: document.querySelector(".site-header"),
    onContact: () => navigateTo("/contact"),
  });
});
onBeforeUnmount(() => {
  cancelled = true;
  dispose?.();
});
</script>
<template>
  <div
    class="badge-stage grid h-[720px] min-w-0 self-start items-stretch min-[1800px]:h-[760px] max-lg:h-[660px] max-md:row-start-1 max-md:mt-0 max-md:h-[610px] max-[375px]:h-[560px]"
  >
    <canvas
      id="scene"
      class="badge-canvas pointer-events-none absolute top-0 left-[var(--badge-canvas-left,0px)] z-2 block h-[var(--badge-canvas-height,100%)] min-h-0 w-[var(--badge-canvas-width,100%)] min-w-0 touch-auto rounded-card outline-none focus-visible:brightness-[1.18]"
      ref="canvas"
      role="button"
      tabindex="0"
      aria-pressed="false"
      aria-label="Art Jazmines interactive ID badge. Drag to swing. Click or press Enter to flip. Press Escape to reset."
    ></canvas>
    <p
      id="status"
      class="badge-status pointer-events-none z-1 col-start-1 row-start-1 m-0 max-w-[30ch] self-center justify-self-center p-6 text-center text-base"
      ref="status"
      role="status"
    >
      Preparing the studio pass…
    </p>
  </div>
</template>
