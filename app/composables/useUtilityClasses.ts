import { mergeClasses } from "~/utils/classes";

/** Caller utilities replace shared component defaults; semantic hooks remain intact. */
export function useUtilityClasses(defaults: string) {
  const attrs = useAttrs();
  function attributes() {
    const { class: _class, ...rest } = attrs;
    return rest;
  }
  // Read attrs on every render; useAttrs is deliberately not a reactive object.
  const classes = () => mergeClasses(defaults, attrs.class);
  return { attributes, classes };
}
