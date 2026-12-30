<script lang="ts" setup>
import { computed, ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { CalendarIcon, CheckIcon, ChevronDownIcon } from '@heroicons/vue/20/solid'
import {
  DropdownMenuContent,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuRoot,
  DropdownMenuTrigger
} from 'reka-ui'
import SaButton from './SaButton.vue'
import { usePortalBody, usePortalModal } from './portalBody'
import { SA_DAY, SA_HOUR, type SaTimeRange, type SaTimeRangeKey } from './useSaTimeRange'

/** How a moment is written: as a time of day, a day and a time, or a day. */
export type SaMomentStyle = 'time' | 'dateTime' | 'date'

/** Writes [moment] as [style] asks, in the format and the zone the screen reads moments in. */
export type SaMomentFormat = (moment: Date, style: SaMomentStyle) => string

/**
 * The time range a list is read within, in a table's `#toolbar`: a button naming the range, over a
 * menu of the ranges. A range is always set, so it is never a filter, and clearing the filters leaves
 * it as it is.
 *
 * The menu chooses rather than acts, unlike `SaMenu`: its items are radio items, one checked. Each
 * hint names the moment a read made now would start from, worked out as the menu opens, and every
 * moment is written by [format], since how a deployment's operator writes a date is the screen's.
 */
const props = defineProps<{
  timeRange: SaTimeRange
  format: SaMomentFormat
}>()

const { t } = useI18n()
const portalBody = usePortalBody()
const modal = usePortalModal(portalBody)
// The primitive names the menu after its button, "Time: Last 24 hours", unless told otherwise.
const menuLabel = useId()

const SECONDS_IN = { days: SA_DAY, hours: SA_HOUR, minutes: 60 } as const

// The largest unit the time kept is a whole number of, so that 36 hours is not 1.5 days.
function duration(seconds: number): string {
  for (const [unit, length] of Object.entries(SECONDS_IN)) {
    if (seconds % length === 0) {
      const count = seconds / length
      return t(`sa.timeRange.${unit}`, { count }, count)
    }
  }
  return t('sa.timeRange.seconds', { count: seconds }, seconds)
}

function nameOf(key: SaTimeRangeKey): string {
  const kept = props.timeRange.kept
  return key === 'allKept' && kept !== undefined
    ? t('sa.timeRange.ranges.allKept', { duration: duration(kept) })
    : t(`sa.timeRange.ranges.${key}`)
}

const name = computed(() => nameOf(props.timeRange.key))
const accessibleName = computed(() => t('sa.timeRange.current', { range: name.value }))

const openedAt = ref(new Date())

function onOpen(open: boolean) {
  if (open) {
    openedAt.value = new Date()
  }
}

function hintOf(key: SaTimeRangeKey): string {
  const now = openedAt.value
  const start = props.timeRange.startOf(key, now)
  if (key === 'lastHour') {
    return t('sa.timeRange.backTo', {
      now: props.format(now, 'time'),
      start: props.format(start, 'time')
    })
  }
  return t('sa.timeRange.since', {
    start: props.format(start, key === 'last24Hours' ? 'dateTime' : 'date')
  })
}

const items = computed(() =>
  props.timeRange.ranges.map((key) => ({ key, name: nameOf(key), hint: hintOf(key) }))
)
</script>

<template>
  <DropdownMenuRoot :modal="modal" @update:open="onOpen">
    <DropdownMenuTrigger as-child>
      <SaButton
        variant="secondary"
        :label="accessibleName"
        :aria-label="accessibleName"
        :icon="CalendarIcon"
      >
        <!-- A phone's toolbar shares its line in equal parts, so it says the range's length alone. -->
        <span class="sm:hidden">{{ t(`sa.timeRange.short.${timeRange.key}`) }}</span>
        <span class="inline-flex items-center gap-1.5 max-sm:hidden">
          {{ name }}
          <ChevronDownIcon class="size-4 shrink-0" />
        </span>
      </SaButton>
    </DropdownMenuTrigger>
    <!-- Hidden rather than `sr-only`: a name is read from a hidden element all the same, and nothing of
         the component's own could hold an absolutely placed one. -->
    <span :id="menuLabel" hidden>{{ t('sa.timeRange.label') }}</span>
    <DropdownMenuPortal :to="portalBody">
      <DropdownMenuContent
        align="start"
        :side-offset="4"
        :collision-padding="16"
        :aria-labelledby="menuLabel"
        class="sa-menu sa-overlay-animated max-w-[calc(100vw-2rem)] min-w-64 py-1"
      >
        <DropdownMenuRadioGroup :model-value="timeRange.key">
          <!-- The highlight wins over the fill of the checked range, whose check and weight still
               say which it is. -->
          <DropdownMenuRadioItem
            v-for="item in items"
            :key="item.key"
            :value="item.key"
            class="sa-menu-item text-gray-900 data-[highlighted]:bg-gray-100 data-[state=checked]:font-medium data-[state=checked]:not-data-[highlighted]:bg-primary-subtle"
            @select="timeRange.choose(item.key)"
          >
            <template #default="{ checked }">
              <span class="min-w-0 flex-1">{{ item.name }}</span>
              <span class="text-xs font-normal whitespace-nowrap text-gray-500 tabular-nums">{{
                item.hint
              }}</span>
              <CheckIcon
                class="size-4 shrink-0 text-primary"
                :class="{ invisible: !checked }"
                aria-hidden="true"
              />
            </template>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
