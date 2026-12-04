<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import SaAlert from './SaAlert.vue'
import SaButton, { type SaButtonVariant } from './SaButton.vue'
import SaDialog from './SaDialog.vue'
import SaSheet from './SaSheet.vue'
import { usePortalBody } from './portalBody'
import { saBelowSm } from './useSaListGrows'

/**
 * The question a destructive action asks before it reaches the server. Its no, "No, cancel", takes
 * the focus as it opens, so Enter never destroys by accident.
 *
 * From `sm:` it is a dialog's card, its no before the confirming button. Below it, it is the sheet a
 * combobox opens there, its buttons stacked at the foot of the screen with the confirming one on top.
 */
const props = withDefaults(
  defineProps<{
    open: boolean
    /** Repeats the verb of the title, as "Revoke grant", never "OK" or "Yes". */
    confirmLabel: string
    confirmVariant?: SaButtonVariant
    /** Holds the confirmation back while what it would act on is not yet chosen. */
    confirmDisabled?: boolean
    /** While the call runs: the buttons wait, and the dialog cannot be dismissed. */
    loading?: boolean
    /** Why the call failed, kept on the dialog so that it can be tried again. */
    error?: string | null
  }>(),
  {
    confirmVariant: 'danger',
    confirmDisabled: false,
    loading: false,
    error: null
  }
)

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()

const { t } = useI18n()
const portalBody = usePortalBody()

// It opens once it knows the document it is drawn in, which a dialog mounted open learns only as it
// mounts: the window it would read its width from before then is the page's, not a frame's.
const shown = computed(() => props.open && portalBody.value !== undefined)

// Whether it opens as a sheet, read as it opens from the window it is drawn in, which is a frame's
// own in the site's demos. It holds until it opens again, so that a sheet closes as a sheet.
const sheet = ref(false)

watch(shown, (opened) => {
  if (opened) {
    sheet.value = saBelowSm(portalBody.value)
  }
})

const sheetCancel = ref<InstanceType<typeof SaButton>>()

// The sheet's close button comes first in it, and the focus belongs to the no.
function onSheetOpenAutoFocus(event: Event) {
  event.preventDefault()
  ;(sheetCancel.value?.$el as HTMLButtonElement | undefined)?.focus()
}
</script>

<template>
  <SaDialog :open="shown && !sheet" :dismiss-disabled="loading" @close="emit('cancel')">
    <template #title>
      <slot name="title" />
    </template>

    <slot />

    <SaAlert v-if="error" color="danger" class="mt-4">
      {{ error }}
    </SaAlert>

    <template #actions>
      <SaButton
        variant="secondary"
        :label="t('sa.confirmDialog.cancel')"
        :disabled="loading"
        @click="emit('cancel')"
      />
      <SaButton
        :variant="confirmVariant"
        :label="confirmLabel"
        :submitting="loading"
        :disabled="confirmDisabled"
        @click="emit('confirm')"
      />
    </template>
  </SaDialog>

  <SaSheet
    :open="shown && sheet"
    :dismiss-disabled="loading"
    @close="emit('cancel')"
    @open-auto-focus="onSheetOpenAutoFocus"
  >
    <template #title>
      <slot name="title" />
    </template>

    <!-- The head and the buttons hold their places, and what is between them scrolls. -->
    <div class="min-h-0 flex-1 overflow-y-auto p-4 text-sm">
      <slot />

      <SaAlert v-if="error" color="danger" class="mt-4">
        {{ error }}
      </SaAlert>
    </div>

    <div class="flex shrink-0 flex-col gap-3 border-t border-gray-200 px-4 pt-4 pb-6">
      <SaButton
        class="w-full"
        :variant="confirmVariant"
        :label="confirmLabel"
        :submitting="loading"
        :disabled="confirmDisabled"
        @click="emit('confirm')"
      />
      <SaButton
        ref="sheetCancel"
        class="w-full"
        variant="secondary"
        :label="t('sa.confirmDialog.cancel')"
        :disabled="loading"
        @click="emit('cancel')"
      />
    </div>
  </SaSheet>
</template>
