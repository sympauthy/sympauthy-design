import { inject, type ComputedRef, type InjectionKey, type Ref } from 'vue'

/**
 * The `id`s describing a field's control, while it has any: the line under it, then its
 * requirements. `SaField` provides them and a control reads them, so a screen reader reads the
 * error or the hint, and the rules the value is held to, with the control whichever control it is.
 */
export const FIELD_DESCRIPTION: InjectionKey<ComputedRef<string | undefined>> =
  Symbol('field-description')

export const useFieldDescription = () => inject(FIELD_DESCRIPTION, undefined)

/**
 * Where `SaFieldRequirements` writes its `id` while it is drawn in a field, so that `SaField` links
 * it after the line under the control rather than in its place.
 */
export const FIELD_REQUIREMENTS: InjectionKey<Ref<string | undefined>> =
  Symbol('field-requirements')
