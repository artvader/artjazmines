const pages = {
  home: {
    path: "/",
    title: "Art Jazmines | Frontend Developer & UI Designer",
    description:
      "Frontend and UI developer with 20+ years of experience. Art Jazmines combines visual design, Vue, Angular, React and design systems to build thoughtful digital experiences.",
  },
  about: {
    path: "/about",
    title: "About Art Jazmines | Frontend & UI Engineering",
    description:
      "Meet Art Jazmines: 20+ years in web and UI development, a visual design background, and 14 years of enterprise UI engineering at Xuenn.",
  },
  services: {
    path: "/services",
    title: "Web Development & Design Services | Art Jazmines",
    description:
      "Explore frontend development, branding and visual identity, print and editorial design, and interactive prototyping services from Art Jazmines.",
  },
  portfolio: {
    path: "/portfolio",
    title: "Selected Web & UI Projects | Art Jazmines Portfolio",
    description:
      "Explore seven projects by Art Jazmines, including Little Zhuyin, Music Museum, LAPR+, Lutong Bahay, Trilite RMS, My Cineplex and Cinema.",
  },
  contact: {
    path: "/contact",
    title: "Contact Art Jazmines | Discuss Your Next Project",
    description:
      "Have a website, app or visual challenge in mind? Contact Art Jazmines to discuss frontend development, UI design and creative projects.",
  },
} as const;

export function usePageSeo(key: keyof typeof pages) {
  const page = pages[key];
  const site = useRuntimeConfig().public.siteUrl.replace(/\/$/, "");
  const url = site + (page.path === "/" ? "/" : page.path);
  const image = site + "/assets/images/hero-material-texture.webp";
  useSeoMeta({
    title: page.title,
    description: page.description,
    ogTitle: page.title,
    ogDescription: page.description,
    ogUrl: url,
    ogType: "website",
    ogSiteName: "Art Jazmines",
    ogImage: image,
    ogImageAlt:
      "Sculptural violet material artwork from the Art Jazmines portfolio",
    ogImageWidth: 1536,
    ogImageHeight: 1024,
    twitterCard: "summary_large_image",
    twitterTitle: page.title,
    twitterDescription: page.description,
    twitterImage: image,
    robots: "index, follow",
  });
  useHead({
    link: [{ rel: "canonical", href: url }],
    script: [
      {
        key: "portfolio-structured-data",
        type: "application/ld+json",
        textContent: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": site + "/#person",
              name: "Art Jazmines",
              url: site + "/",
              jobTitle: "Frontend Developer and UI Designer",
              knowsAbout: [
                "Frontend Development",
                "UI Design",
                "Vue",
                "Angular",
                "React",
                "Tailwind CSS",
                "Design Systems",
              ],
              sameAs: [
                "https://github.com/artvader",
                "https://www.codester.com/artjazmines",
                "https://www.linkedin.com/in/art-jazmines-877a574",
              ],
            },
            {
              "@type":
                key === "about"
                  ? "AboutPage"
                  : key === "contact"
                    ? "ContactPage"
                    : key === "portfolio"
                      ? "CollectionPage"
                      : "WebPage",
              "@id": url + "#page",
              url,
              name: page.title,
              description: page.description,
              about: { "@id": site + "/#person" },
            },
          ],
        }),
      },
    ],
  });
}
