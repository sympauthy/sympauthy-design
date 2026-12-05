# BackButton

<p class="caps-note">Flow · specified here, implemented in the app</p>

The way back to the step before, at the top-left of a flow card, drawn where the page's step offers one.

## Usage

- **Only where the page's step offers a way back.** On a step that offers none it is absent, rather than disabled, so that a page never shows a control that can never be used; it is disabled only for a moment, as under _Behavior_. Which steps offer one is the server's.
- **At the top-left of the card, above the title**, apart from the page's own actions at the bottom of the card. Its place in the card is [AuthCard](/components/auth-card)'s.
- **An action of the page whose meaning includes going back stays the page's own control**, as the reset's "Use a different {identifier}". It shows the going back on Back.
- **Only the flow draws it**, so it stays out of the package: an app built like the admin goes back through its own [Button](/components/button) under its form, as a [Stepper](/components/stepper)'s process does.
- **Not for** the card's one action or a secondary path: those are a [Button](/components/button) or a [Link](/components/link), as [the flow pages](/flow#inside-the-card) say.

## Look

It is drawn quieter than any of the card's buttons, so that it never competes with the card's one primary action: no border and no fill at rest.

- **Place**: its row reaches into the card's padding, so that the button sits 8px from the card's top and left edges at every width, and the title starts 12px closer under it than the card's gap would put it. The title stays centred.
- **Box**: `control-height` tall and at least as wide (see [Control height](/foundations/control-height)), `radius-md`, padded `space-1.5` on the side of its mark and 10px on the side of its word.
- **Mark**: a 16px chevron pointing left, `space-1.5` before the word, as an icon is from [a Button's](/components/button#look) label. It takes the word's color in every state. It is the button's own, not one a consumer passes, so [the rule that an icon inside a button is passed as its `icon` prop](/foundations/iconography) does not reach it.
- **Word**: `flow-label`, in `ink-700`, not underlined.

## Behavior

- **At rest**: as its look above.
- **Hover**, at rest only: the word in `ink-900`, on an `ink-50` fill.
- **Focus**: the 2px `focus-ring` outline offset by 2px that links and buttons take ([Focus, states and motion](/foundations/focus)), for the keyboard alone.
- **Going back**, while a back of the page is on its way, whatever sent it (Back itself, an action of the page whose meaning includes going back, or the browser's Back), until the next page arrives or the back fails: a small `primary` [Spinner](/components/spinner) in place of the chevron, the word "Going back..." in `ink-700`, the cursor `wait`, and no fill. Once the back fails, Back is at rest again.
- **Disabled**, while any other request of the page is on its way, so that two requests never race: the chevron and "Back" in `on-disabled`, the color of a disabled button's label, no fill, and the cursor `not-allowed`.
- **While going back or disabled**, Back keeps the focus if it holds it and stays in the keyboard's order, and a press does nothing, so that the focus is never dropped while the page waits ([Focus management](/foundations/focus-management)).

What else on the page is locked while going back, and when the flow sends a back, are the flow's.

## Content

- **It always reads "Back".** The step says that it can go back, not where to, so the word cannot name where it leads.
- **"Going back..." is its progress form**, as a button in flight keeps its verb ([Content](/foundations/content)).
- **They are the flow's words**, drawn in the page's language, since the package does not ship the button.

## Accessibility

- **It is a `<button>`, not a link**: going back changes what is on the screen, and a link is not for an action that changes something on the screen ([Button](/components/button#usage)).
- **"Back" is its name.** It is not named for where it leads, as the admin's link back is under [Navigation](/foundations/navigation#accessibility), since the page does not know where (WCAG 4.1.2).
- **Going back, it is marked busy (`aria-busy`)**, and its name is its word, "Going back...". As Button's Spinner in flight, the Spinner carries no words of its own, so Back is named once.
- **Disabled, it is `aria-disabled`, not `disabled`**, as a `refused` [Button](/components/button#accessibility) is, so that it keeps the focus and its place in the keyboard's order (WCAG 2.1.1).

**The consumer provides** whether the page's step offers a way back, whether a back or another request of the page is on its way, and the handler sending the back.

## Related

- [AuthCard](/components/auth-card): the place above the title it fills.
- [Flow pages](/flow): where Back stands among the card's actions.
- [Navigation](/foundations/navigation): the flow's one way back.
- [Button](/components/button): the card's other buttons, and its states in flight and refused.
- [Spinner](/components/spinner): what it draws while going back.
