<script lang="ts" setup>
import { computed, onMounted, onUpdated, ref } from 'vue'
import { ChevronDownIcon } from '@heroicons/vue/20/solid'
import SaInput from './SaInput.vue'
import { useControlAttrs } from './controlAttrs'
import { useFieldDescription } from './fieldDescription'

/**
 * A choice among the values a field admits, written as `option` elements in the default slot. The
 * browser's arrow is replaced by a chevron, since it follows neither the theme nor the box's
 * padding, and a list the deployment sizes reaches for `SaListbox` instead.
 *
 * A `<select>` has no `readonly`, so a locked one is drawn as a locked SaInput holding the chosen
 * option's words, which takes the `id` and the description. The select stays, hidden, so that its
 * value is still sent with its form.
 */
const props = withDefaults(
  defineProps<{
    /** Draws the error border; pair it with SaField's `error`. */
    invalid?: boolean
    /** A value the person reads and cannot change, marked with a lock, as on SaInput. */
    locked?: boolean
  }>(),
  {
    invalid: false,
    locked: false
  }
)

const model = defineModel<string>({ default: '' })
const description = useFieldDescription()

// As SaInput: `class` sizes the wrapper the chevron is positioned against, and everything else a
// caller says is said to the select.
defineOptions({ inheritAttrs: false })

const { attrs, fieldAttrs } = useControlAttrs()

// While locked, what names and describes the field goes to the input a person reaches, and what the
// form reads, as `name` and `disabled`, stays on the select.
const named = (key: string) => key === 'id' || key.startsWith('aria-')
const inputAttrs = computed(() =>
  Object.fromEntries(Object.entries(fieldAttrs.value).filter(([key]) => named(key)))
)
const selectAttrs = computed(() =>
  props.locked
    ? Object.fromEntries(Object.entries(fieldAttrs.value).filter(([key]) => !named(key)))
    : fieldAttrs.value
)

const select = ref<HTMLSelectElement>()

// The options are the slot's, so their words are read from the select once it is drawn.
const chosenLabel = ref('')
function readChosenLabel() {
  const options = Array.from(select.value?.options ?? [])
  chosenLabel.value = options.find((option) => option.value === model.value)?.text ?? ''
}
onMounted(readChosenLabel)
onUpdated(readChosenLabel)
</script>

<template>
  <div class="relative" :class="attrs.class" :style="attrs.style">
    <SaInput
      v-if="props.locked"
      v-bind="inputAttrs"
      :model-value="chosenLabel"
      :invalid="props.invalid"
      locked
    />
    <select
      ref="select"
      :aria-describedby="props.locked ? undefined : description"
      v-bind="selectAttrs"
      v-model="model"
      :aria-invalid="props.invalid || undefined"
      class="sa-control sa-control-focus sa-control-field w-full appearance-none pr-9"
      :class="[props.invalid ? 'border-danger' : '', props.locked ? 'hidden' : 'block']"
    >
      <slot />
    </select>
    <ChevronDownIcon
      v-if="!props.locked"
      class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-gray-500"
    />
  </div>
</template>
