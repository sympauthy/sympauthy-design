<script lang="ts" setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { XMarkIcon } from '@heroicons/vue/20/solid'
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle
} from 'reka-ui'
import { useDismissGuard } from './dismissGuard'
import { usePortalBody } from './portalBody'

/**
 * The one sheet of a phone: the full width of the screen and the height its keyboard leaves of it,
 * sliding up from the bottom over a dialog's scrim, under a head naming it beside a close button.
 * Below `sm:`, a combobox opens its list in it and a confirmation asks its question in it, so the two
 * cannot drift apart. Not exported: the component opening it decides when a phone is handed one.
 *
 * It is controlled by [open] and `close`, as a dialog is.
 */
const props = withDefaults(
  defineProps<{
    open: boolean
    /** Blocks Escape and the close button, while a request is in flight. */
    dismissDisabled?: boolean
  }>(),
  {
    dismissDisabled: false
  }
)

const emit = defineEmits<{
  close: []
  openAutoFocus: [event: Event]
  closeAutoFocus: [event: Event]
}>()

const { t } = useI18n()

// Names the close button, and is its title.
const closeName = computed(() => t('sa.sheet.close'))
const portalBody = usePortalBody()

/**
 * The part of the screen the sheet fills: the visual viewport, which a phone's keyboard shrinks where
 * it leaves the layout viewport whole, as iOS Safari and Chrome on Android do. Filling the layout
 * viewport would leave the end of what it holds under the keyboard. It is kept as the sheet closes,
 * so that it slides down from where it stood, and read again as it opens.
 */
const visible = ref<{ top: number; height: number }>()
let stopFollowing: (() => void) | undefined

function followVisibleViewport() {
  const viewport = portalBody.value?.ownerDocument.defaultView?.visualViewport
  if (!viewport) {
    return
  }
  const update = () => {
    visible.value = { top: viewport.offsetTop, height: viewport.height }
  }
  update()
  viewport.addEventListener('resize', update)
  viewport.addEventListener('scroll', update)
  stopFollowing = () => {
    viewport.removeEventListener('resize', update)
    viewport.removeEventListener('scroll', update)
  }
}

// Follows it once the sheet is open and knows the window it is drawn in, which a sheet mounted open
// learns only as it mounts.
watch(
  () => props.open && portalBody.value,
  (shown) => {
    stopFollowing?.()
    stopFollowing = undefined
    if (shown) {
      followVisibleViewport()
    }
  }
)

onBeforeUnmount(() => stopFollowing?.())

const { onOpenChange, preventWhenDisabled } = useDismissGuard(
  () => props.dismissDisabled,
  () => emit('close')
)
</script>

<template>
  <DialogRoot :open="open" @update:open="onOpenChange">
    <DialogPortal :to="portalBody">
      <DialogOverlay class="sa-dialog-animated fixed inset-0 z-50 bg-nav/50" />
      <DialogContent
        class="sa-sheet-animated fixed inset-0 z-50 flex flex-col bg-white text-gray-700"
        :style="
          visible
            ? { top: `${visible.top}px`, bottom: 'auto', height: `${visible.height}px` }
            : undefined
        "
        :aria-describedby="undefined"
        @open-auto-focus="emit('openAutoFocus', $event)"
        @close-auto-focus="emit('closeAutoFocus', $event)"
        @escape-key-down="preventWhenDisabled"
        @pointer-down-outside="preventWhenDisabled"
        @interact-outside="preventWhenDisabled"
      >
        <!-- The title wraps rather than being cut, and the close button stays beside its first line:
             its padding centres a 24px line on the button's height. -->
        <div class="flex shrink-0 items-start gap-2 border-b border-gray-200 py-1 pr-1 pl-4">
          <DialogTitle
            as="h2"
            class="min-w-0 flex-1 py-2.5 text-base font-semibold wrap-anywhere text-gray-900"
          >
            <slot name="title" />
          </DialogTitle>
          <DialogClose
            :aria-label="closeName"
            :title="closeName"
            :disabled="dismissDisabled"
            class="flex size-control shrink-0 items-center justify-center rounded-md text-gray-500 outline-primary -outline-offset-2 focus-visible:outline-2 enabled:hover:text-gray-700 disabled:cursor-not-allowed disabled:text-gray-400"
          >
            <XMarkIcon class="size-5" />
          </DialogClose>
        </div>
        <slot />
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
