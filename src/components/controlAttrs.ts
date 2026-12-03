import { computed, useAttrs } from 'vue'

/**
 * What a control drawn in a wrapper hands each: `class` and `style` reach the wrapper, so that a
 * caller sizes the control with its marks, and everything else reaches the control itself, where a
 * placeholder or an `id` is read. The component sets `inheritAttrs: false`.
 */
export function useControlAttrs() {
  const attrs = useAttrs()
  const fieldAttrs = computed(() => {
    // Vue tracks a read of an attribute, not a listing of them: spreading the attributes of a control
    // that has none reads nothing, and one a caller adds later would never reach the control.
    void attrs.class
    const rest = { ...attrs }
    delete rest.class
    delete rest.style
    return rest
  })
  return { attrs, fieldAttrs }
}
