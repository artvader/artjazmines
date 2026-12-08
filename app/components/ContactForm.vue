<script setup lang="ts">
const form = ref<HTMLFormElement | null>(null);
const sending = ref(false);
const status = ref("");
let controller: AbortController | undefined;
let disposed = false;
onBeforeUnmount(() => {
  disposed = true;
  controller?.abort();
});

async function submit() {
  if (!form.value || sending.value || !form.value.reportValidity()) return;
  const data = new FormData(form.value);
  if (String(data.get("_gotcha") || "").trim()) return;
  if (
    !String(data.get("name") || "").trim() ||
    !String(data.get("message") || "").trim()
  ) {
    status.value = "Please include your name and a message.";
    return;
  }
  sending.value = true;
  status.value = "Sending your message...";
  controller = new AbortController();
  const timeout = setTimeout(() => controller?.abort(), 20000);
  try {
    const response = await fetch(form.value.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Submission failed");
    if (disposed) return;
    form.value?.reset();
    status.value =
      "Thanks! Your message has been sent. I'll get back to you soon.";
  } catch {
    if (!disposed)
      status.value =
        "Couldn't confirm delivery. Your message is still here; please try again shortly.";
  } finally {
    clearTimeout(timeout);
    if (!disposed) sending.value = false;
  }
}
</script>

<template>
  <form
    ref="form"
    class="contact-form grid min-w-0 gap-6"
    action="https://formspree.io/f/meaeelvj"
    method="POST"
    :aria-busy="sending"
    @submit.prevent="submit"
  >
    <label
      class="contact-label grid gap-3 text-base leading-normal tracking-normal"
      >Your name<input
        class="contact-field w-full min-w-0 rounded-card border-0 bg-input px-6 py-3 tracking-normal text-body outline-none focus:bg-input-focus"
        name="name"
        autocomplete="name"
        required
        maxlength="120"
    /></label>
    <label
      class="contact-label grid gap-3 text-base leading-normal tracking-normal"
      >Your email<input
        class="contact-field w-full min-w-0 rounded-card border-0 bg-input px-6 py-3 tracking-normal text-body outline-none focus:bg-input-focus"
        name="email"
        type="email"
        autocomplete="email"
        required
        maxlength="254"
    /></label>
    <label
      class="contact-label grid gap-3 text-base leading-normal tracking-normal"
      >What are you working on?<textarea
        class="contact-field w-full min-w-0 rounded-card border-0 bg-input px-6 py-3 tracking-normal text-body outline-none focus:bg-input-focus min-h-[140px] resize-y"
        name="message"
        required
        maxlength="5000"
        rows="5"
      ></textarea>
    </label>
    <input type="hidden" name="_subject" value="Portfolio inquiry" />
    <div hidden aria-hidden="true">
      <input
        name="_gotcha"
        tabindex="-1"
        autocomplete="off"
        aria-label="Leave empty"
      />
    </div>
    <PrimaryAction class="justify-self-start" type="submit" :disabled="sending">
      {{ sending ? "Sending..." : "Send message" }}
    </PrimaryAction>
    <p
      class="form-status m-0 max-w-[36ch] text-base leading-[1.56] text-muted"
      role="status"
      aria-live="polite"
    >
      {{ status }}
    </p>
  </form>
</template>
