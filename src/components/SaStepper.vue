<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { CheckIcon } from '@heroicons/vue/20/solid'

export interface SaStep {
  /** Names the step, as "Claims". */
  label: string
  /** The answer given to the step, as "4 claims, 2 locked", drawn under it once it is done. */
  summary?: string
}

/**
 * How far along a process with steps a person is, as a flow creating a record page by page. From
 * `sm:` it is the list of the steps, the done ones leading back to themselves; below it, a strip
 * naming the current step over a bar of them. It follows the window across `sm:`, as a stylesheet
 * does.
 *
 * A step's state follows from where it sits: every step before [current] is done, and every step
 * after it is not started. The stepper holds no step of its own: it says which done step a person
 * picked, and the app moves there.
 */
const props = withDefaults(
  defineProps<{
    steps: SaStep[]
    /** The step on screen, counted from 0. */
    current: number
    /**
     * Holds the done steps where they are, once the flow has created what it shows only once, as an
     * invitation's code: their names lead nowhere. Not a locked control: nothing draws a lock.
     */
    locked?: boolean
  }>(),
  {
    locked: false
  }
)

const emit = defineEmits<{
  /** A done step was picked, by its index, for the app to move to. */
  select: [index: number]
}>()

const { t } = useI18n()

/** Says which step is on screen, as "Step 3 of 5". */
const position = computed(() =>
  t('sa.stepper.position', { current: props.current + 1, total: props.steps.length })
)

const currentLabel = computed(() => props.steps[props.current]?.label)

type State = 'done' | 'current' | 'notStarted'

const stateOf = (index: number): State =>
  index < props.current ? 'done' : index === props.current ? 'current' : 'notStarted'

const dotClasses: Record<State, string> = {
  done: 'border-primary bg-primary text-on-primary',
  current: 'border-primary bg-white text-primary',
  // `ink-400`, which holds 3:1 on `ground` and on `surface`: the ring is what tells this step from
  // the current one.
  notStarted: 'border-gray-400 bg-white text-gray-500'
}
</script>

<template>
  <div>
    <nav :aria-label="t('sa.stepper.label')" class="hidden sm:block">
      <p class="sa-field-label mb-4">{{ position }}</p>
      <ol>
        <li
          v-for="(step, index) in steps"
          :key="index"
          :aria-current="stateOf(index) === 'current' ? 'step' : undefined"
          class="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3"
        >
          <div aria-hidden="true" class="flex flex-col items-center">
            <span
              class="flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold tabular-nums"
              :class="dotClasses[stateOf(index)]"
            >
              <CheckIcon v-if="stateOf(index) === 'done'" class="size-4" />
              <template v-else>{{ index + 1 }}</template>
            </span>
            <span
              v-if="index < steps.length - 1"
              class="min-h-4 w-0.5 flex-1"
              :class="stateOf(index) === 'done' ? 'bg-primary' : 'bg-gray-200'"
            />
          </div>

          <!-- Its top padding centres the name's first line on the dot. -->
          <div
            class="flex min-w-0 flex-col items-start gap-0.5 pt-1 text-sm wrap-anywhere"
            :class="{ 'pb-6': index < steps.length - 1 }"
          >
            <!-- A standing link's look and target, rather than a text button's padded box, so that
                 its name lines up with the others'. -->
            <button
              v-if="stateOf(index) === 'done' && !locked"
              type="button"
              class="sa-link relative max-w-full text-left font-medium after:absolute after:inset-x-0 after:top-1/2 after:h-full after:min-h-control after:min-w-control after:-translate-y-1/2"
              @click="emit('select', index)"
            >
              <span aria-hidden="true">{{ step.label }}</span>
              <span class="sr-only">{{ t('sa.stepper.goBack', { step: step.label }) }}</span>
            </button>
            <span v-else-if="stateOf(index) === 'done'" class="font-medium text-gray-900">
              <span aria-hidden="true">{{ step.label }}</span>
              <span class="sr-only">{{ t('sa.stepper.done', { step: step.label }) }}</span>
            </span>
            <span v-else-if="stateOf(index) === 'current'" class="font-semibold text-gray-900">
              {{ step.label }}
            </span>
            <span v-else class="font-medium text-gray-500">
              <span aria-hidden="true">{{ step.label }}</span>
              <span class="sr-only">{{ t('sa.stepper.notStarted', { step: step.label }) }}</span>
            </span>

            <span v-if="stateOf(index) === 'done' && step.summary" class="text-gray-500">
              {{ step.summary }}
            </span>
          </div>
        </li>
      </ol>
    </nav>

    <!-- It reopens no step: going back is the app's own Back button, under its form. -->
    <div class="flex flex-col gap-2 border-b border-gray-200 bg-white px-4 py-3 sm:hidden">
      <p class="flex items-baseline gap-2 text-sm">
        <span class="min-w-0 flex-1 font-semibold wrap-anywhere text-gray-900">
          {{ currentLabel }}
        </span>
        <span class="shrink-0 text-xs whitespace-nowrap text-gray-500">{{ position }}</span>
      </p>
      <div aria-hidden="true" class="flex gap-1">
        <span
          v-for="(step, index) in steps"
          :key="index"
          class="h-1 flex-1 rounded-full"
          :class="index <= current ? 'bg-primary' : 'bg-gray-200'"
        />
      </div>
    </div>
  </div>
</template>
