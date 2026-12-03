<script lang="ts" setup>
import { ExclamationCircleIcon } from '@heroicons/vue/20/solid'

/**
 * What went wrong with a value, in `danger` and led by an icon: the line `SaField` draws its
 * `error` with, and the one a control drawn without a field, as the flow's code boxes, draws under
 * itself.
 *
 * `id` and `class` reach its root. A caller outside `SaField` gives it an `id` and names it in its
 * control's `aria-describedby`, since no field links the two.
 */
defineProps<{
  message: string
}>()
</script>

<template>
  <!-- The icon sets an error apart from a hint at a glance, centred on the message's first line. -->
  <p class="flex gap-1 text-sm text-danger">
    <ExclamationCircleIcon class="mt-0.5 size-4 shrink-0" />
    <span>{{ message }}</span>
  </p>
</template>
