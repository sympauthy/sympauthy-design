# Field

<p class="caps-note">Common · shipped in <code>@sympauthy/design</code> as <code>SaField</code> around <code>SaInput</code>, <code>SaPasswordInput</code>, <code>SaSelect</code> or <code>SaTextarea</code>, with <code>SaFieldRequirements</code> under it, and <code>SaFieldError</code> for its error line</p>

A labelled input, the same in both apps: `SaField` around `SaInput`, `SaPasswordInput`, `SaSelect` or `SaTextarea`, the rules its value is held to under it in `SaFieldRequirements`, and its error line in `SaFieldError`, which a control drawn without a field draws on its own.

<script setup>
import { computed, ref } from 'vue'
import { SearchIcon } from '../.vitepress/theme/demo-icons'
const name = ref('Billing dashboard')
const uri = ref('https://billing.example.com/callback')
const search = ref('')
const email = ref('ada@example.com')
const password = ref('hunter2')
const newPassword = ref('correct-horse-battery')
const middleName = ref('')
const signUpPassword = ref('correct-horse-battery')
const clientId = ref('c3f1e0a2-7b4d-4e8a-9f21')
const invitedEmail = ref('grace@example.com')
const theme = ref('auto')
const notes = ref('')
const claims = ref('{"email": true}')
const domain = ref('billing.example.com')
const callback = computed(() => `https://${domain.value}/callback`)
const lockedClaims = ref('{\n  "email": true,\n  "email_verified": true,\n  "name": true,\n  "locale": true\n}')
const rulesPassword = ref('')
const rules = computed(() => [
  { label: 'At least 12 characters', met: rulesPassword.value.length >= 12 },
  { label: 'At least one number', met: /\d/.test(rulesPassword.value) },
  { label: 'Not your email address', met: rulesPassword.value !== '' && rulesPassword.value !== email.value }
])
const shortPassword = ref('hunter22')
const shortRules = computed(() => [
  { label: 'At least 12 characters', met: shortPassword.value.length >= 12 },
  { label: 'At least one number', met: /\d/.test(shortPassword.value) },
  { label: 'Not your email address', met: shortPassword.value !== '' && shortPassword.value !== email.value }
])
</script>

## Demo

<div class="demo demo-surface"><div class="stack">
  <SaField label="Client name" for="demo-name"><SaInput id="demo-name" v-model="name" /></SaField>
  <SaField label="Redirect URI" for="demo-uri" hint="Must match the URI the client sends exactly."><SaInput id="demo-uri" v-model="uri" mono /></SaField>
  <SaField label="Search" for="demo-search"><SaInput id="demo-search" v-model="search" :icon="SearchIcon" placeholder="Name or email" /></SaField>
  <SaField label="Email" for="demo-email"><SaInput id="demo-email" v-model="email" type="email" autocomplete="email" /></SaField>
  <SaField label="Middle name" for="demo-middle" optional><SaInput id="demo-middle" v-model="middleName" autocomplete="additional-name" /></SaField>
  <SaField label="Password" for="demo-new-pass" hint="At least 12 characters."><SaPasswordInput id="demo-new-pass" v-model="newPassword" autocomplete="new-password" /></SaField>
  <SaField label="Password" for="demo-pass" error="The password must contain at least 12 characters."><SaPasswordInput id="demo-pass" v-model="password" autocomplete="new-password" invalid /></SaField>
  <SaField label="Password" for="demo-pass-off"><SaPasswordInput id="demo-pass-off" v-model="password" disabled /></SaField>
  <SaField label="Client ID" for="demo-id"><SaInput id="demo-id" v-model="clientId" mono disabled /></SaField>
  <SaField label="Domain" for="demo-domain"><SaInput id="demo-domain" v-model="domain" mono /></SaField>
  <SaField label="Callback URL" for="demo-callback" hint="Built from the domain above."><SaInput id="demo-callback" :model-value="callback" mono readonly /></SaField>
  <SaField label="Email" for="demo-invited" hint="Set by your invitation."><SaInput id="demo-invited" v-model="invitedEmail" type="email" autocomplete="email" locked /></SaField>
  <SaField label="Theme" for="demo-theme" hint="Which theme a person sees first."><SaSelect id="demo-theme" v-model="theme"><option value="auto">Follow the device</option><option value="light">Light</option><option value="dark">Dark</option></SaSelect></SaField>
  <SaField label="Theme" for="demo-theme-bad" error="Choose a theme to continue."><SaSelect id="demo-theme-bad" v-model="theme" invalid><option value="auto">Follow the device</option></SaSelect></SaField>
  <SaField label="Theme" for="demo-theme-locked" hint="Set by your organization."><SaSelect id="demo-theme-locked" v-model="theme" locked><option value="auto">Follow the device</option><option value="light">Light</option><option value="dark">Dark</option></SaSelect></SaField>
  <SaField label="Theme" for="demo-theme-off"><SaSelect id="demo-theme-off" v-model="theme" disabled><option value="auto">Follow the device</option></SaSelect></SaField>
  <SaField label="Notes" for="demo-notes"><SaTextarea id="demo-notes" v-model="notes" placeholder="What this client is for" /></SaField>
  <SaField label="Claims" for="demo-claims" hint="A JSON document."><SaTextarea id="demo-claims" v-model="claims" :rows="4" mono /></SaField>
  <SaField label="Claims" for="demo-claims-locked" hint="Set by your organization."><SaTextarea id="demo-claims-locked" v-model="lockedClaims" :rows="3" mono locked /></SaField>
</div></div>

A new password with the rules the server holds it to, each ticked as it is met, and the same rules under an error.

<div class="demo demo-surface"><div class="stack">
  <SaField label="Password" for="demo-rules-pass"><SaPasswordInput id="demo-rules-pass" v-model="rulesPassword" autocomplete="new-password" /><template #requirements><SaFieldRequirements :requirements="rules" /></template></SaField>
  <SaField label="Password" for="demo-rules-bad" error="Use at least 12 characters."><SaPasswordInput id="demo-rules-bad" v-model="shortPassword" autocomplete="new-password" invalid /><template #requirements><SaFieldRequirements :requirements="shortRules" /></template></SaField>
</div></div>

Submitting this form hides the password again, as a form of the flow does.

<div class="demo demo-surface"><form class="stack" @submit.prevent>
  <SaField label="Email" for="demo-sign-up-email"><SaInput id="demo-sign-up-email" v-model="email" type="email" autocomplete="email" /></SaField>
  <SaField label="Password" for="demo-sign-up-pass"><SaPasswordInput id="demo-sign-up-pass" v-model="signUpPassword" autocomplete="new-password" /></SaField>
  <div class="row"><SaButton type="submit" label="Create account" /></div>
</form></div>

The error line on its own, as a control drawn without a field draws it under itself.

<div class="demo demo-surface"><SaFieldError message="That code is not the one we sent. Check the latest email and try again." /></div>

## Usage

- **One field in both apps.** The admin's forms and the flow's cards draw the same field, at the same size: a field is where density gives way to a thumb and a phone's keyboard.
- **`mono`**: anything read character by character, such as a URI, a token or a JSON document.
- **`icon`**: a field whose purpose the icon names.
- **`autocomplete`**: set it on every field of the flow (`email`, `current-password`, `new-password`, `one-time-code`).
- **`locked`**: a value the person has to read and cannot change, such as the address their invitation was made for, kept in the form beside the fields they fill in. The field's `hint` says why it cannot change. `SaInput`, `SaTextarea`, `SaSelect` and a [Combobox](/components/combobox) take it.
- **`readonly`**, on `SaInput` and `SaTextarea`: the browser's own, for a value something else on the form sets and nothing typed may change. It draws as an editable field, since the value does change; one the person cannot change is `locked`.
- **`optional`**: a field a person may leave empty, marked "(optional)". A form marks the fewer kind, so a required field is never starred.
- **`SaPasswordInput`**: every password, new or current. A person who can check what they typed is not asked to type it twice, so a form never asks to confirm a password.
- **`SaFieldRequirements`**: the rules a value is held to, as a new password's, listed under the field in its `#requirements` slot so that the first submit succeeds. Every rule is listed from the start, the met ones ticked.
- **`SaFieldError`**: the error line of a control `SaField` cannot hold, as the flow's [CodeInput](/components/code-input), which draws no label of its own. Inside a field, pass `error` instead: `SaField` draws the line with it.
- **`#trailing`**: one mark on `SaInput`'s trailing edge, the size of an icon, such as `SaPasswordInput`'s toggle.
- **`SaSelect`**: a choice among a list the build knows the length of. A list the deployment sizes is a [Listbox](/components/listbox).
- **`SaTextarea`**: several lines of text, opening at the height `rows` gives it.
- **Not for** a long list of values to choose one from, such as a time zone: use [Combobox](/components/combobox).
- **Not for** an action about a field, such as "Forgot password?": it goes under the form, as a [Link](/components/link) or a [Button](/components/button) with `variant="text"`. A target that small beside a label is hard to press.
- **Not for** a value read outside any form: that is a `.sa-field-label` over the value, as on [RecordPage](/components/record-page).

## Look

- **Label**: above the control, in `flow-label`.
- **Optional mark**: "(optional)" after the label, in the label's size at 400 and `ink-500`.
- **Control**: `.sa-control`, so `control-height` tall (see [Control height](/foundations/control-height)), with `surface`, an `ink-400` border and `radius-md`. Its text is 16px in `ink-900`: below that, iOS zooms the page when the field takes focus.
- **Placeholder**: `ink-500`.
- **Icon**: 16px in `ink-400`, on the control's leading edge.
- **Trailing mark**: 16px, `space-3` in from the control's trailing edge, which keeps the typed text clear of it.
- **Password toggle**: an eye in `ink-500`, `ink-700` on hover, slashed while the password is shown. It is pressed over a `control-height` square that is not drawn (see [Control height](/foundations/control-height)).
- **Locked**: an `ink-50` fill, as a disabled control has, with its text in `ink-900`, as an editable one's, and a 16px lock in `ink-500` on the trailing edge in place of any trailing mark or chevron. A textarea draws it beside its first line. The lock is darker than the leading icon's `ink-400`, which falls under 3:1 on `ink-50`.
- **Read-only**: drawn as an editable control.
- **Chevron**: a select draws a 16px chevron in `ink-500` in place of the browser's arrow, on the trailing edge.
- **Line under it**: one line of help in `ink-500`, or of error in `danger`, both 14px. An error line draws a 16px exclamation mark before its message, `space-1` from it, so that a person scanning a long form tells its errors from its hints at a glance. `SaFieldError` draws it, in a field or under a control drawn without one.
- **Requirements**: under the line, `space-1.5` from it, one line per rule in the order the app gives them, 14px, `space-1` apart. A met rule draws a 16px check in a circle in `tag-green` and its text in `ink-700`; a rule not met, a dot in `ink-400` centred in the same 16px and its text in `ink-500`. Neither is drawn in `danger`: a rule not met yet is not an error.
- **Gap**: `space-1.5`. The field owns the label and the gap, and the control owns its box.

## Behavior

- **Focus**: the one focus ring through `.sa-control-focus` (see [Focus, states and motion](/foundations/focus)).
- **Invalid** (`invalid`): a `danger` border. `SaField`'s `error` replaces the hint while set; pass both.
- **Disabled** (`disabled`): an `ink-50` fill, `ink-500` text and a `not-allowed` cursor. A password's toggle is disabled with its input, in `ink-400`.
- **Locked** (`locked`): nothing a person does changes the value. Tab reaches the field and it draws the focus ring, and its value is sent with its form, as an editable field's is. `invalid` still draws on it, so an error the server answers stands under it as under any other.
- **Locked text**: `SaInput` and `SaTextarea` turn on `readonly`, so the value can be selected and copied while typing, pasting or dropping text changes nothing. The cursor is the text cursor, since selecting is not refused.
- **Locked select**: a `<select>` has no `readonly` of its own, so a locked one is drawn as a locked `SaInput` holding the chosen option's words, and behaves as one. The select stays, hidden, so that its value is still sent with its form.
- **Read-only** (`readonly`, on `SaInput` and `SaTextarea`): the browser's own `readonly` and nothing more, so typing changes nothing while the field draws, takes the focus and is sent as an editable one.
- **Requirements**: a rule is ticked as the value meets it, which the app works out as the person types, and loses its tick when it no longer does. The list stays while an error shows, so a person told what went wrong still sees which rule is not met.
- **Shown password**: pressing the toggle shows what was typed, and pressing it again hides it. It never changes `autocomplete`. When the form holding it is submitted the password is hidden again, with nothing for the app to do; outside a `<form>` it stays as the person left it.

## Content

- **An error says what went wrong and what to do next** (see [Content](/foundations/content)).
- **A hint says what the label cannot**: a format or a consequence.
- **A requirement says what the value must hold**, as "At least 12 characters" or "Not your email address", never what went wrong: it is drawn before anything is typed. The app words each one, in the person's language.
- **"(optional)" and "Show password" are the package's**, the same on every form. The toggle's name says what it does when it is not pressed, and never changes.

## Accessibility

- **The label names the control** (WCAG 1.3.1). Pass the control's `id` as `SaField`'s `for`, which also lets a click on the label focus it.
- **`invalid` sets `aria-invalid`** (WCAG 3.3.1).
- **The line under a control is linked to it with `aria-describedby`** (WCAG 1.3.1). `SaField` gives the line an `id` and the control reads it, so a screen reader reads an error or a hint with the field. A caller's own `aria-describedby` replaces it on every control of this page, and on a [Combobox](/components/combobox) and a [RadioGroup](/components/radio-group). A [Listbox](/components/listbox) and a [TagsInput](/components/tags-input) keep the line linked, and take a caller's on their wrapper.
- **A control drawn without a field links its error line itself** (WCAG 1.3.1). No field gives `SaFieldError` an `id`, so the caller gives it one and names it in the control's `aria-describedby`.
- **The requirements are linked after the line** (WCAG 1.3.1). `SaFieldRequirements` gives `SaField` its `id`, which describes the control after the error or the hint, so a screen reader reads the label, the line, then each rule and whether it is met, as "At least 12 characters, met.". Linking the list leaves the line linked.
- **A tick is not announced as it changes**: the list carries no live region, so nothing talks over the person typing. Its state is read again when the control next takes the focus.
- **A met rule differs from one not met by its mark**, a check against a dot, and not by its color alone (WCAG 1.4.1). The marks draw no words; the sentence a screen reader reads says whether the rule is met.
- **A locked control stays in the tab order and announces that it cannot change**, with its label, its value and the line under it, which says why (WCAG 4.1.2): as read-only, a select through the input drawn in its place. It differs from an editable one by its lock and not by its fill alone (WCAG 1.4.1); the lock draws no words.
- **The optional mark is inside the `<label>`**, so a screen reader reads it with the label: "Middle name (optional)" (WCAG 3.3.2).
- **The error line's icon draws no words**: the message says what went wrong, and the icon is what sets it apart from a hint by more than its color (WCAG 1.4.1).
- **The password's toggle has one name, "Show password", and `aria-pressed` says whether the password is shown**, so a screen reader hears "Show password, pressed" rather than a name changing under it (WCAG 4.1.2). Browsers drawing a reveal button of their own in a password field have it hidden, so the field holds one toggle.
- **`SaField` tells the control it holds its label and whether it is optional**, as it tells it the `id` of the line under it. A [Combobox](/components/combobox) heads its sheet with the label and offers to clear an optional field; a [Listbox](/components/listbox) is named by it.
- **The border's contrast** is held on [Color](/foundations/color#accessibility).

## API

The consumer provides the label text, the value binding, the control's `id`, the error message from validation, and the requirements with whether each is met. The field, the password's toggle and the requirements draw their other words from the package's, in the app's language (see [Using in the apps](/using-in-apps#the-package-s-words)).

### SaField

| Name            | Type      | Default | Description                                              |
| --------------- | --------- | ------- | -------------------------------------------------------- |
| `label`         | `string`  |         | Required. What is being filled in.                       |
| `for`           | `string`  |         | The `id` of the control.                                 |
| `hint`          | `string`  |         | A line under the control, for what the label cannot say. |
| `error`         | `string`  |         | Replaces the hint while set, in `danger`.                |
| `optional`      | `boolean` | `false` | Marks the field optional, after the label.               |
| `#default`      | slot      |         | The control.                                             |
| `#help`         | slot      |         | Drawn beside the label, for a help tooltip.              |
| `#requirements` | slot      |         | Under the line, for an `SaFieldRequirements`.            |

### SaFieldError

`id` and `class` reach its line, so that a caller links it to its control and spaces it.

| Name      | Type     | Default | Description                                     |
| --------- | -------- | ------- | ----------------------------------------------- |
| `message` | `string` |         | Required. What went wrong, and what to do next. |

### SaInput

Everything else reaches the `<input>`, such as `id`, `placeholder`, `autocomplete` or `disabled`, except `class` and `style`, which reach its wrapper so that a caller can size it.

| Name        | Type        | Default  | Description                                                                   |
| ----------- | ----------- | -------- | ----------------------------------------------------------------------------- |
| `type`      | `string`    | `'text'` | The input's type.                                                             |
| `icon`      | `Component` |          | Drawn inside the field, on its leading edge.                                  |
| `mono`      | `boolean`   | `false`  | For a value read character by character.                                      |
| `invalid`   | `boolean`   | `false`  | Draws the error border; pair it with `error`.                                 |
| `readonly`  | `boolean`   | `false`  | The browser's own, drawn as an editable field.                                |
| `locked`    | `boolean`   | `false`  | A value read and not changed, marked with a lock. Turns on `readonly`.        |
| `v-model`   | `string`    | `''`     | The value.                                                                    |
| `#trailing` | slot        |          | One mark the size of an icon, on the trailing edge. Not drawn while `locked`. |

### SaPasswordInput

Everything else reaches the `<input>`, as on `SaInput`, `autocomplete` included. `SaPasswordInputProps` is exported for an app wrapping it.

| Name       | Type      | Default | Description                                   |
| ---------- | --------- | ------- | --------------------------------------------- |
| `invalid`  | `boolean` | `false` | Draws the error border; pair it with `error`. |
| `disabled` | `boolean` | `false` | Disables the input and its toggle.            |
| `v-model`  | `string`  | `''`    | The password.                                 |

### SaFieldRequirements

`SaFieldRequirement` and `SaFieldRequirementsProps` are exported.

| Name           | Type                                | Default | Description                                             |
| -------------- | ----------------------------------- | ------- | ------------------------------------------------------- |
| `requirements` | `{ label: string; met: boolean }[]` |         | Required. The rules, in order, and whether each is met. |

### SaSelect

Everything else reaches the `<select>`, except `class` and `style`, which reach its wrapper so that a caller can size it. While it is locked, `id` and every `aria-` attribute reach the input drawn in its place.

| Name       | Type      | Default | Description                                       |
| ---------- | --------- | ------- | ------------------------------------------------- |
| `invalid`  | `boolean` | `false` | Draws the error border; pair it with `error`.     |
| `locked`   | `boolean` | `false` | A value read and not changed, marked with a lock. |
| `v-model`  | `string`  | `''`    | The value.                                        |
| `#default` | slot      |         | The `option` elements.                            |

### SaTextarea

Everything else reaches the `<textarea>`, except `class` and `style`, which reach its wrapper so that a caller can size it.

| Name       | Type      | Default | Description                                                            |
| ---------- | --------- | ------- | ---------------------------------------------------------------------- |
| `rows`     | `number`  | `2`     | The height it opens at.                                                |
| `mono`     | `boolean` | `false` | For a value read character by character.                               |
| `invalid`  | `boolean` | `false` | Draws the error border; pair it with `error`.                          |
| `readonly` | `boolean` | `false` | The browser's own, drawn as an editable field.                         |
| `locked`   | `boolean` | `false` | A value read and not changed, marked with a lock. Turns on `readonly`. |
| `v-model`  | `string`  | `''`    | The value.                                                             |

## Related

- [Control height](/foundations/control-height): the box every control shares.
- [Type](/foundations/type): `flow-label`.
- [Focus, states and motion](/foundations/focus): the ring on a control.
- [AuthCard](/components/auth-card): the flow's fields in a card.
- [Combobox](/components/combobox): one value among many, opened from a field.
- [Listbox](/components/listbox): a choice among a list the deployment sizes, drawn open.
- [ErrorSummary](/components/error-summary): every error of a long form, at its top.
- [TagsInput](/components/tags-input): several values, entered one at a time.
- [CodeInput](/components/code-input): the flow's one-time code, in place of a field.
