<script lang="ts" setup>
import { inject, onBeforeUnmount, onMounted, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { CheckCircleIcon } from '@heroicons/vue/20/solid'
import { FIELD_REQUIREMENTS } from './fieldDescription'

/** One rule a field's value is held to: the words of its line, and whether the value meets it. */
export interface SaFieldRequirement {
  label: string
  met: boolean
}

/**
 * The rules a field's value is held to, under the field, each ticked once the value meets it, so
 * that the first submit succeeds. A rule not met yet is not an error: nothing turns `danger` while
 * the person types.
 *
 * Drawn in `SaField`'s `#requirements` slot, it describes the control after the field's own line.
 * It carries no live region, so a tick is not announced over the person typing; the state is read
 * again when the control next takes the focus.
 */
export interface SaFieldRequirementsProps {
  requirements: SaFieldRequirement[]
}

defineProps<SaFieldRequirementsProps>()

const { t } = useI18n()

const id = useId()
const linked = inject(FIELD_REQUIREMENTS, undefined)

onMounted(() => {
  if (linked) {
    linked.value = id
  }
})

onBeforeUnmount(() => {
  if (linked?.value === id) {
    linked.value = undefined
  }
})
</script>

<template>
  <ul :id="id" class="flex flex-col gap-1 text-sm">
    <li
      v-for="requirement in requirements"
      :key="requirement.label"
      class="relative flex gap-1.5"
      :class="requirement.met ? 'text-gray-700' : 'text-gray-500'"
    >
      <!-- The mark sets a met rule apart by its shape, and not by its color alone. -->
      <CheckCircleIcon
        v-if="requirement.met"
        class="mt-0.5 size-4 shrink-0 text-tag-green"
        aria-hidden="true"
      />
      <span
        v-else
        class="mt-0.5 flex size-4 shrink-0 items-center justify-center"
        aria-hidden="true"
      >
        <span class="size-1.5 rounded-full bg-gray-400" />
      </span>
      <!-- A screen reader reads the rule and its state as one sentence, which a language words in its
           own order. -->
      <span aria-hidden="true">{{ requirement.label }}</span>
      <span class="sr-only">{{
        t(requirement.met ? 'sa.fieldRequirements.met' : 'sa.fieldRequirements.notMet', {
          rule: requirement.label
        })
      }}</span>
    </li>
  </ul>
</template>
