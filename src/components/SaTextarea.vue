<script lang="ts" setup>
import { computed, useAttrs } from 'vue'
import { LockClosedIcon } from '@heroicons/vue/20/solid'
import { useFieldDescription } from './fieldDescription'

/**
 * Several lines of text a person types. [rows] is the height it opens at, and the only thing that
 * distinguishes one from another.
 *
 * A locked textarea draws a lock in its top trailing corner, beside the first line, as SaInput draws
 * one on its trailing edge.
 */
const props = withDefaults(
  defineProps<{
    rows?: number
    /** For a value read character by character: a JSON document, a list of identifiers. */
    mono?: boolean
    /** Draws the error border; pair it with SaField's `error`. */
    invalid?: boolean
    /** The browser's own, drawn as an editable textarea, as on SaInput. */
    readonly?: boolean
    /** A value the person reads and cannot change, marked with a lock. It is `readonly` too. */
    locked?: boolean
  }>(),
  {
    rows: 2,
    mono: false,
    invalid: false,
    readonly: false,
    locked: false
  }
)

const model = defineModel<string>({ default: '' })
const description = useFieldDescription()

// As SaInput: `class` sizes the wrapper the lock is positioned against, and everything else a caller
// says is said to the textarea.
defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const fieldAttrs = computed(() => {
  const rest = { ...attrs }
  delete rest.class
  delete rest.style
  return rest
})
</script>

<template>
  <div class="relative" :class="attrs.class" :style="attrs.style">
    <textarea
      :aria-describedby="description"
      v-bind="fieldAttrs"
      v-model="model"
      :rows="props.rows"
      :readonly="props.readonly || props.locked"
      :aria-invalid="props.invalid || undefined"
      class="sa-control sa-control-focus sa-control-field block w-full"
      :class="[
        props.mono ? 'font-mono' : '',
        props.invalid ? 'border-danger' : '',
        props.locked ? 'bg-gray-50 pr-9' : ''
      ]"
    />
    <!-- Centred on the first line: the control's 8px of padding, then half of its 24px line. -->
    <LockClosedIcon
      v-if="props.locked"
      class="pointer-events-none absolute top-3 right-3 size-4 text-gray-500"
    />
  </div>
</template>
