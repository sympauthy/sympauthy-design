<script lang="ts" setup>
import { computed } from 'vue'

/**
 * The time a record happened, over the day it happened on, in a `SaTableCell` under a `fit` column.
 * Below `sm:`, where a cell stands beside its label, it reads on one line, the day then the time.
 *
 * Both lines are written by the screen, in the format and the zone it reads moments in, and the
 * moment itself is marked as a machine-readable time, so that it is read as itself rather than as
 * the words written for it.
 */
const props = defineProps<{
  /** The moment, as a `Date` or an ISO 8601 string. */
  moment: Date | string
  /** The time of day, as "07:41:03". */
  time: string
  /** The day, as "10/11/2026". */
  day: string
}>()

// A moment that is no date is left unmarked rather than failing the row: the words still read.
const datetime = computed(() => {
  if (typeof props.moment === 'string') {
    return props.moment
  }
  return Number.isNaN(props.moment.getTime()) ? undefined : props.moment.toISOString()
})
</script>

<template>
  <!-- The day comes first, as a phone reads it; from `sm:` the time is set over it. -->
  <time
    :datetime="datetime"
    class="inline-flex gap-1 whitespace-nowrap tabular-nums sm:flex sm:flex-col-reverse sm:gap-0"
  >
    <span class="sm:text-xs sm:text-gray-500">{{ day }}</span>
    <span>{{ time }}</span>
  </time>
</template>
