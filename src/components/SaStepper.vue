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
    /**
     * The step on screen, counted from 0, and held among the steps: one past the last draws the last
     * as current rather than "Step 6 of 5".
     */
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

/** The step on screen, among the steps there are. */
const at = computed(() => Math.min(Math.max(props.current, 0), props.steps.length - 1))

/** Says which step is on screen, as "Step 3 of 5". */
const position = computed(() =>
  t('sa.stepper.position', { current: at.value + 1, total: props.steps.length })
)

type State = 'done' | 'current' | 'notStarted'

/** Each step, with the state that follows from where it sits. */
const rows = computed(() =>
  props.steps.map((step, index) => ({
    step,
    index,
    state: (index < at.value ? 'done' : index === at.value ? 'current' : 'notStarted') as State,
    last: index === props.steps.length - 1
  }))
)

const dotClasses: Record<State, string> = {
  done: 'border-primary bg-primary text-on-primary',
  current: 'border-primary bg-white text-primary',
  // `ink-400`, which holds 3:1 on `ground` and on `surface`: the ring is what tells this step from
  // the current one.
  notStarted: 'border-gray-400 bg-white text-gray-500'
}
</script>

<template>
  <div v-if="steps.length">
    <nav :aria-label="t('sa.stepper.label')" class="hidden sm:block">
      <p class="sa-field-label mb-4">{{ position }}</p>
      <ol>
        <li
          v-for="{ step, index, state, last } in rows"
          :key="index"
          :aria-current="state === 'current' ? 'step' : undefined"
          class="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3"
        >
          <div aria-hidden="true" class="flex flex-col items-center">
            <span
              class="flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold tabular-nums"
              :class="dotClasses[state]"
            >
              <CheckIcon v-if="state === 'done'" class="size-4" />
              <template v-else>{{ index + 1 }}</template>
            </span>
            <span
              v-if="!last"
              class="min-h-4 w-0.5 flex-1"
              :class="state === 'done' ? 'bg-primary' : 'bg-gray-200'"
            />
          </div>

          <!-- Its top padding centres the name's first line on the dot. -->
          <div
            class="flex min-w-0 flex-col items-start gap-0.5 pt-1 text-sm wrap-anywhere"
            :class="{ 'pb-6': !last }"
          >
            <!-- A standing link's look and target, rather than a text button's padded box, so that
                 its name lines up with the others': not centred in its minimum width. -->
            <button
              v-if="state === 'done' && !locked"
              type="button"
              class="sa-link sa-link-target max-w-full min-w-control text-left font-medium"
              @click="emit('select', index)"
            >
              <span aria-hidden="true">{{ step.label }}</span>
              <span class="sr-only">{{ t('sa.stepper.goBack', { step: step.label }) }}</span>
            </button>
            <span v-else-if="state === 'done'" class="relative font-medium text-gray-900">
              <span aria-hidden="true">{{ step.label }}</span>
              <span class="sr-only">{{ t('sa.stepper.done', { step: step.label }) }}</span>
            </span>
            <span v-else-if="state === 'current'" class="font-semibold text-gray-900">
              {{ step.label }}
            </span>
            <span v-else class="relative font-medium text-gray-500">
              <span aria-hidden="true">{{ step.label }}</span>
              <span class="sr-only">{{ t('sa.stepper.notStarted', { step: step.label }) }}</span>
            </span>

            <span v-if="state === 'done' && step.summary" class="text-gray-500">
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
          {{ steps[at]?.label }}
        </span>
        <span class="shrink-0 text-xs whitespace-nowrap text-gray-500">{{ position }}</span>
      </p>
      <div aria-hidden="true" class="flex gap-1">
        <span
          v-for="{ index } in rows"
          :key="index"
          class="h-1 flex-1 rounded-full"
          :class="index <= at ? 'bg-primary' : 'bg-gray-200'"
        />
      </div>
    </div>
  </div>
</template>
