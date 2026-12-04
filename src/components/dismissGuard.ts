/**
 * The rule every dialog of the package is dismissed by: it says when a person dismissed it, and
 * refuses Escape and a press outside while [disabled] holds, as while a request is in flight. The
 * dialog keeps the three listeners on its content, so that a reader sees what it refuses.
 */
export function useDismissGuard(disabled: () => boolean, onClose: () => void) {
  // reka-ui only emits `update:open(false)` on a person dismissing the dialog, never when the parent
  // flips `open`, so a parent closing it once a request succeeds gets no second `close`.
  function onOpenChange(value: boolean) {
    if (!value) onClose()
  }

  function preventWhenDisabled(event: Event) {
    if (disabled()) event.preventDefault()
  }

  return { onOpenChange, preventWhenDisabled }
}
