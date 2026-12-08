import { normalizeClass } from "vue";
import { extendTailwindMerge } from "tailwind-merge";

const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "caption",
        "card-title",
        "page-heading",
        "hero",
        "section",
        "stat",
      ],
      radius: ["card"],
      spacing: ["section", "section-mobile", "page-gutter", "header"],
      shadow: ["action", "action-hover", "action-active"],
    },
    classGroups: {
      "bg-image": [
        "bg-card",
        "bg-studio",
        "bg-material",
        "bg-hero-art",
        "bg-digital-fire",
        "bg-contact-texture",
        "bg-primary-action",
        "bg-primary-hover",
        "bg-secondary-action",
        "bg-header-tint",
        "bg-heading-accent",
      ],
    },
  },
});

export function mergeClasses(defaults: string, overrides?: unknown) {
  return merge(defaults, normalizeClass(overrides));
}
