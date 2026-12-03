<script lang="ts" setup>
import { LockClosedIcon } from '@heroicons/vue/20/solid'
import { useControlAttrs } from './controlAttrs'
import { useFieldDescription } from './fieldDescription'

/**
 * Several lines of text a person types. [rows] is the height it opens at, and the only thing that
 * distinguishes one from another.
 *
 * A locked textarea draws its box around the text and a lock beside the first line, each in a column
 * of its own, so that the scrollbar of a long value never runs under the lock.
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

// As SaInput: `class` sizes the wrapper, which a locked textarea draws its box on, and everything
// else a caller says is said to the textarea.
defineOptions({ inheritAttrs: false })

const { attrs, fieldAttrs } = useControlAttrs()
</script>

<template>
  <div
    :class="[
      attrs.class,
      props.locked
        ? 'sa-control sa-control-focus-within sa-control-field flex items-start gap-2 bg-gray-50'
        : '',
      props.locked && props.invalid ? 'border-danger' : ''
    ]"
    :style="attrs.style"
  >
    <textarea
      :aria-describedby="description"
      v-bind="fieldAttrs"
      v-model="model"
      :rows="props.rows"
      :readonly="props.readonly || props.locked"
      :aria-invalid="props.invalid || undefined"
      :class="[
        props.locked
          ? 'sa-control-text block min-w-0 flex-1 bg-transparent outline-none'
          : 'sa-control sa-control-focus sa-control-field block w-full',
        props.mono ? 'font-mono' : '',
        props.invalid && !props.locked ? 'border-danger' : ''
      ]"
    />
    <!-- Centred on the first line, whose 24px holds the 16px lock. -->
    <LockClosedIcon v-if="props.locked" class="mt-1 size-4 shrink-0 text-gray-500" />
  </div>
</template>
