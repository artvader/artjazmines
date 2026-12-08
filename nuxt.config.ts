import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2026-12-08",
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: {
    public: {
      siteUrl:
        process.env.NUXT_PUBLIC_SITE_URL || "https://artjazmines.pages.dev",
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      meta: [
        { name: "theme-color", content: "#060419" },
        // Actual pages override this; generated error/SPA fallbacks stay out of search.
        { name: "robots", content: "noindex, follow" },
      ],
      link: [
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/assets/images/a-fire.svg",
        },
        {
          rel: "preconnect",
          href: "https://cdn.fontshare.com",
          crossorigin: "",
        },
      ],
    },
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: [
        "/",
        "/about",
        "/services",
        "/portfolio",
        "/contact",
        "/sitemap.xml",
        "/robots.txt",
      ],
    },
  },
  typescript: { strict: true },
});
