<script lang="ts" setup>
import { computed, ref, useAttrs } from 'vue'
import { ChevronDownIcon, LockClosedIcon } from '@heroicons/vue/20/solid'
import { useFieldDescription } from './fieldDescription'

/**
 * A choice among the values a field admits, written as `option` elements in the default slot. The
 * browser's arrow is replaced by a chevron, since it follows neither the theme nor the box's
 * padding, and a list the deployment sizes reaches for `SaListbox` instead.
 *
 * A locked select draws a lock in place of the chevron. A `<select>` has no `readonly` of its own, so
 * it ignores a press and every key but Tab, and puts back any choice that still reaches it, as one a
 * screen reader makes.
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

const select = ref<HTMLSelectElement>()

const value = computed({
  get: () => model.value,
  set: (chosen) => {
    if (!props.locked) {
      model.value = chosen
    } else if (select.value) {
      select.value.value = model.value
    }
  }
})

// Tab leaves it; any other key would open its list or change its choice.
function onKeydown(event: KeyboardEvent) {
  if (props.locked && event.key !== 'Tab') {
    event.preventDefault()
  }
}

// As SaInput: `class` sizes the wrapper the chevron is positioned against, and everything else a
// caller says is said to the select.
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
    <select
      ref="select"
      :aria-describedby="description"
      v-bind="fieldAttrs"
      v-model="value"
      :aria-invalid="props.invalid || undefined"
      :aria-readonly="props.locked || undefined"
      class="sa-control sa-control-focus sa-control-field block w-full appearance-none pr-9"
      :class="[
        props.invalid ? 'border-danger' : '',
        props.locked ? 'pointer-events-none bg-gray-50' : ''
      ]"
      @keydown="onKeydown"
    >
      <slot />
    </select>
    <LockClosedIcon
      v-if="props.locked"
      class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-gray-500"
    />
    <ChevronDownIcon
      v-else
      class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-gray-500"
    />
  </div>
</template>
