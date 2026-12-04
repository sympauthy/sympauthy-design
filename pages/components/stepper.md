# Stepper

<p class="caps-note">Common · shipped in <code>@sympauthy/design</code> as <code>SaStepper</code></p>

How far along a process with steps a person is: the list of the steps from `sm:`, the done ones leading back to themselves, and a strip naming the current step below it.

<script setup>
import { ref } from 'vue'
const steps = [
  { label: 'Audience', summary: 'admin' },
  { label: 'Claims', summary: '4 claims, 2 locked' },
  { label: 'Details', summary: 'Expires in 7 days' },
  { label: 'Review' },
  { label: 'Share the code' }
]
const last = steps.length - 1
const current = ref(2)
</script>

## Demo

<div class="demo vp-raw">
  <DemoModes :modes="['phone']" flush>
    <template #inline>
    <div class="flex flex-wrap items-start gap-12">
      <div class="flex w-60 flex-col gap-6">
        <SaStepper :steps="steps" :current="current" @select="current = $event" />
        <div><SaButton label="Continue" :disabled="current === last" @click="current = current + 1" /></div>
      </div>
      <div class="w-60">
        <SaStepper :steps="steps" :current="last" locked />
      </div>
    </div>
    </template>
    <template #default>
    <SaStepper :steps="steps" :current="current" @select="current = $event" />
    <div class="p-4"><SaButton label="Continue" :disabled="current === last" @click="current = current + 1" /></div>
    </template>
  </DemoModes>
</div>

## Usage

- **A process a person goes through a page at a time**, such as creating an invitation: the stepper sits beside the form of the current step, on the page's `ground`, and says how far along they are.
- **`locked`**: once the process has created what it shows only once, such as an invitation's code, so that nobody goes back to change what already exists. The done steps stay done, and their names lead nowhere.
- **Not for** going from step to step: Continue and Back are the [Buttons](/components/button) under the app's form. The stepper only leads back to a done step, and the strip leads nowhere.
- **Not for** instructions inside one card, numbered: those are not progress through several pages.
- **Not for** where a screen sits among the others: use [Breadcrumb](/components/breadcrumb) ([Navigation](/foundations/navigation)).

## Look

- **From `sm:`, a list** of the steps, top to bottom, under "Step 3 of 5" in `panel-label`, uppercase `ink-500`, `space-4` over the first step.
- **Step**: a 28px dot with a 2px ring and its number in 12px/700, beside its name in 14px, the dots joined by a 2px line running down to the next; `space-6` between two steps. A long name or summary wraps onto as many lines as it needs, and is never cut.
- **Done**: the dot filled `primary`, a check in `on-primary` in place of its number, and the summary of its answer under the name in `ink-500`, where the app gave one. The name has a standing [Link](/components/link)'s look and target: `primary`, underlined, with an undrawn `control-height` target around its text, rather than a text [Button](/components/button)'s padded box, so that it lines up with the other steps' names.
- **Done and locked**: drawn as a done step, but its name is plain `ink-900` text. It draws no lock: it is not a locked control.
- **Current**: the dot filled `surface` with a `primary` ring around its number, in `primary`, and its name at 600 in `ink-900`.
- **Not started**: the dot filled `surface` with an `ink-400` ring around its number, and the number and name in `ink-500`. `ink-400` holds 3:1 against the `ground` around the dot and the `surface` inside it, since the ring is what tells this step from the current one (see [Color](/foundations/color#accessibility)).
- **Line**: `primary` from a done step to the next, `ink-200` from any other. It repeats what the dots say, so it is not held to 3:1.
- **Below `sm:`, a strip** in place of the list, the width of its container, on a `surface` band of its own with an `ink-200` rule under it. It holds the current step's name in 14px/600 `ink-900`, wrapping onto as many lines as it needs, and "Step 3 of 5" beside its first line in 12px `ink-500`, never cut nor wrapped; under them, a bar of one 4px segment per step, `space-1` apart, the segments up to and including the current one in `primary` and the others in `ink-200`. An app reaching the edges of the screen with it draws it outside its page's padding, directly under the [Breadcrumb](/components/breadcrumb)'s bar.

## Behavior

- **State**: a step's state follows from where it sits. Every step before `current` is done, and every step after it is not started. A `current` past the last step draws the last as current, and a stepper with no steps draws nothing.
- **Summary**: drawn under a done step only. One the app gives for a step after the current one, as after a person goes back from step 3 to step 1, is not drawn until that step is done again.
- **Going back**: pressing a done step's name emits `select` with its index, and the app moves there. The stepper holds no step of its own.
- **Locked** (`locked`): a done step's name is out of the tab order, and pressing it does nothing.
- **Hover**: a done step's name takes `primary-hover`, as a link does.
- **Focus**: a done step's name takes the 2px `focus-ring` outline of [Focus, states and motion](/foundations/focus).
- **Mode**: it follows the window. Turning a tablet or resizing a window across `sm:` redraws it as the other, unlike a [Combobox](/components/combobox) or a [ConfirmDialog](/components/confirm-dialog), which read the width once, as they open.
- **Strip**: it reopens no step. Going back is the app's own Back button, under its form.

## Content

- **A step's name says what is asked on it**, in a word or two, as "Claims".
- **A summary says the answer given**, as briefly as it can be read back, as "4 claims, 2 locked".
- **"Step 3 of 5", "Steps" and what a screen reader hears after a step's name are the package's**, the same in every process (see [Content](/foundations/content)).

## Accessibility

- **The list is a navigation named "Steps"**, an ordered list of the steps (WCAG 1.3.1).
- **The current step is marked `aria-current="step"`**, which a screen reader announces as current; no words of the package's repeat it, as [Pagination](/components/pagination) and [Tabs](/components/tabs) mark their current item.
- **A done step is a button**, whose name is the step's followed by ", done, go back to this step", or a step's name followed by ", done" once the steps are locked. A step not started is followed by ", not started". Each name leads what it is announced as, so a person speaking to their device can say it (WCAG 2.5.3).
- **A done step's target reaches `control-height`**, which no link is held to, as a standing [Link](/components/link)'s does.
- **The strip's bar is hidden from screen readers**: the step's name and "Step 3 of 5" say what it shows.
- **Color is not the only signal** (WCAG 1.4.1): a done step draws a check, the current one its number in `primary`, and a step not started its number in `ink-500`.

## API

The consumer provides the steps, which one is current, whether the done steps are locked, and moves to the step a person picks. The stepper draws its other words from the package's, in the app's language (see [Using in the apps](/using-in-apps#the-package-s-words)).

| Name      | Type                    | Default | Description                                                             |
| --------- | ----------------------- | ------- | ----------------------------------------------------------------------- |
| `steps`   | `SaStep[]`              |         | Required. Each step's `label`, and the `summary` of its answer, if any. |
| `current` | `number`                |         | Required. The step on screen, counted from 0, and held among the steps. |
| `locked`  | `boolean`               | `false` | The done steps lead nowhere.                                            |
| `@select` | event (`index: number`) |         | A done step was picked; the app moves to it.                            |

## Related

- [Link](/components/link): the look and target of a done step's name.
- [Button](/components/button): Continue and Back, under the app's form.
- [Breadcrumb](/components/breadcrumb): the bar the strip sits under on a phone, which says where a screen sits rather than how far along a process is.
- [Navigation](/foundations/navigation): why a process with steps is not part of it.
