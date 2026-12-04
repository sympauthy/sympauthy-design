# ConfirmDialog

<p class="caps-note">Common · shipped in <code>@sympauthy/design</code> as <code>SaConfirmDialog</code></p>

The question a destructive action asks before it reaches the server: a card centred on the screen from `sm:`, and below it a sheet rising from the bottom of the screen.

<script setup>
import { ref } from 'vue'
const open = ref(false)
const failing = ref(false)
const slow = ref(false)
const slowLoading = ref(false)
const slowError = ref(null)
function confirmSlow() {
  slowError.value = null
  slowLoading.value = true
  setTimeout(() => {
    slowLoading.value = false
    slowError.value = 'The server did not answer. Try again in a moment.'
  }, 1500)
}
function cancelSlow() {
  slow.value = false
  slowError.value = null
}
</script>

## Demo

<div class="demo vp-raw">
  <DemoModes :modes="['phone']" :height="560">
    <template #inline>
    <div class="flex flex-wrap items-center gap-2">
      <SaButton label="Revoke grant" @click="open = true" />
      <SaButton label="Revoke grant, with an error" @click="failing = true" />
      <SaButton label="Revoke grant, failing" @click="slow = true" />
    </div>
    <SaConfirmDialog :open="open" confirm-label="Revoke grant" @confirm="open = false" @cancel="open = false">
      <template #title>Revoke this grant?</template>
      The client is signed out of this account at once. This cannot be undone.
    </SaConfirmDialog>
    <SaConfirmDialog :open="failing" confirm-label="Revoke grant" error="The server did not answer. Try again in a moment." @confirm="failing = false" @cancel="failing = false">
      <template #title>Revoke this grant?</template>
      The client is signed out of this account at once. This cannot be undone.
    </SaConfirmDialog>
    <SaConfirmDialog :open="slow" confirm-label="Revoke grant" :loading="slowLoading" :error="slowError" @confirm="confirmSlow" @cancel="cancelSlow">
      <template #title>Revoke this grant?</template>
      The client is signed out of this account at once. This cannot be undone.
    </SaConfirmDialog>
    </template>
    <template #default>
    <div class="flex flex-col items-start gap-2">
      <SaButton label="Revoke grant" @click="open = true" />
      <SaButton label="Revoke grant, with an error" @click="failing = true" />
      <SaButton label="Revoke grant, failing" @click="slow = true" />
    </div>
    <SaConfirmDialog :open="open" confirm-label="Revoke grant" @confirm="open = false" @cancel="open = false">
      <template #title>Revoke this grant?</template>
      The client is signed out of this account at once. This cannot be undone.
    </SaConfirmDialog>
    <SaConfirmDialog :open="failing" confirm-label="Revoke grant" error="The server did not answer. Try again in a moment." @confirm="failing = false" @cancel="failing = false">
      <template #title>Revoke this grant?</template>
      The client is signed out of this account at once. This cannot be undone.
    </SaConfirmDialog>
    <SaConfirmDialog :open="slow" confirm-label="Revoke grant" :loading="slowLoading" :error="slowError" @confirm="confirmSlow" @cancel="cancelSlow">
      <template #title>Revoke this grant?</template>
      The client is signed out of this account at once. This cannot be undone.
    </SaConfirmDialog>
    </template>
  </DemoModes>
</div>

## Usage

- **Every destructive action**, before it reaches the server.
- **`confirmVariant`**: `danger`, the default, for what destroys. Pass another [Button](/components/button) variant for a confirmation that destroys nothing.
- **Not for** a form with several fields: use [Dialog](/components/dialog).

## Look

- **From `sm:`, a card**: [Dialog](/components/dialog)'s shell, its footer holding a secondary "No, cancel" first and the confirming button last.
- **Below `sm:`, a sheet**: the one a [Combobox](/components/combobox) opens there, so that the package has one sheet on a phone. It is the full width of the screen and the height a phone's keyboard leaves of it, on `surface` over the scrim a Dialog has, with square corners and no handle.
- **Sheet's head**: the question, as a second-level heading in 16px/600 `ink-900`, beside a close button, a 20px cross in `ink-500` in a `control-height` square, over an `ink-200` rule. The question wraps onto as many lines as it needs and is never cut, the close button staying beside its first line.
- **Sheet's body**: what happens to whom, in the Dialog's 14px `ink-700`, then the error's Alert, `space-4` clear of the sheet's edges.
- **Sheet's buttons**: at the foot of the sheet however short the body, one above the other, each the width of the sheet less `space-4` on each side, `space-3` apart, `space-4` under an `ink-200` rule and over `space-6` at the foot of the screen: the confirming button on top, "No, cancel" under it. They stack as [ConfirmRequest](/components/confirm-request) stacks its yes and no on a phone, and the confirming button stays the soft `danger`, since Bordeaux is the only filled button.
- **Error**: a `danger` [Alert](/components/alert), `space-4` under the body.

## Behavior

- **Focus**: it starts on "No, cancel", so Enter never destroys by accident. In the sheet, a keyboard and a screen reader then reach it in the order it is drawn: the close button, the body, the confirming button, then "No, cancel".
- **Dismissing**: Escape and the scrim cancel the card. Escape and the close button cancel the sheet, which covers the screen and leaves no scrim to press.
- **Loading** (`loading`): the confirming button shows it is `submitting`, "No, cancel" and the sheet's close button are disabled, and it cannot be dismissed.
- **Error** (`error`): the alert appears and the dialog stays, so that the action can be tried again.
- **Long content**: the card scrolls. The sheet's head stays at the top and its buttons at the foot, and the body scrolls between them.
- **Motion**: the card fades as a [Dialog](/components/dialog)'s does. The sheet slides up from the bottom over 300ms, and back down as it closes, while the scrim fades, as a Combobox's sheet does. Under `prefers-reduced-motion` both appear in place.
- **Mode**: whether it opens as a card or a sheet is read as it opens, from the width of the window, as a Combobox's is.

## Content

- **The title asks the question with the verb**, as "Revoke this grant?".
- **The body says what happens to whom, and whether it can be undone.**
- **The confirming button repeats the verb**, as "Revoke grant", never "OK" or "Yes" (see [Content](/foundations/content)).
- **The no is "No, cancel"**, the package's, as the Content foundation pairs a confirmation's yes and no.
- **"Close" names the sheet's close button**, the package's, as it names a Combobox's.

## Accessibility

- **The title names the dialog**, through [Dialog](/components/dialog) or the sheet (WCAG 4.1.2). Always fill the `title` slot.
- **The sheet is a dialog**: it holds the focus while it is open, and the page under it is out of reach (WCAG 2.4.3).
- **"Close" names the sheet's close button**, whose cross draws no words (WCAG 4.1.2).
- **An error is announced** through the alert's `role="alert"` (WCAG 4.1.3).

## API

The consumer provides the title, the consequence, the confirming label and the handlers. The component draws "No, cancel" and "Close" from the package's words, in the app's language (see [Using in the apps](/using-in-apps#the-package-s-words)).

| Name              | Type              | Default    | Description                                          |
| ----------------- | ----------------- | ---------- | ---------------------------------------------------- |
| `open`            | `boolean`         |            | Required. Whether it is drawn.                       |
| `confirmLabel`    | `string`          |            | Required. Repeats the title's verb.                  |
| `confirmVariant`  | `SaButtonVariant` | `'danger'` | The confirming button's variant.                     |
| `confirmDisabled` | `boolean`         | `false`    | Holds it back until what it acts on is chosen.       |
| `loading`         | `boolean`         | `false`    | While the call runs.                                 |
| `error`           | `string \| null`  | `null`     | Why the call failed.                                 |
| `@confirm`        | event             |            | The confirming button was pressed.                   |
| `@cancel`         | event             |            | "No, cancel", Escape, the scrim or the close button. |
| `#title`          | slot              |            | The question.                                        |
| `#default`        | slot              |            | What happens to whom, and whether it can be undone.  |

## Related

- [Dialog](/components/dialog): its card, from `sm:`.
- [Combobox](/components/combobox): the sheet it opens below `sm:`.
- [Button](/components/button): the soft `danger` style.
- [Alert](/components/alert): its error.
- [ConfirmRequest](/components/confirm-request): a yes above a no, on a phone.
- [Menu](/components/menu): where most destructive actions start.
- [Focus, states and motion](/foundations/focus): the sheet's slide.
