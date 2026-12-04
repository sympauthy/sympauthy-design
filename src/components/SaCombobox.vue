<script lang="ts" setup>
import { computed, ref, useId, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ChevronUpDownIcon, LockClosedIcon } from '@heroicons/vue/20/solid'
import { PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui'
import SaListbox, { type SaListboxOption } from './SaListbox.vue'
import SaSheet from './SaSheet.vue'
import { useFieldDescription } from './fieldDescription'
import { useFieldLabel } from './fieldLabel'
import { usePortalBody } from './portalBody'
import { saListGrowsQuery } from './useSaListGrows'

/**
 * One value among many, picked from a field that opens a `SaListbox` on request: a control for
 * `SaField`. From `sm:` the list opens in a popover under the field; below it, in a sheet the height
 * of the screen, so that a phone's keyboard never covers the list it is searching.
 *
 * The field it is drawn in gives it its label, which heads the sheet and names the list, and says
 * whether it is optional: an optional field with a value chosen leads its list with "Clear", the way
 * back to empty.
 */
export interface SaComboboxProps {
  options: SaListboxOption[]
  /** Shown while nothing is chosen, as "Choose a time zone". */
  placeholder: string
  /** Names what is being searched, where the list is long enough to be. */
  searchPlaceholder: string
  /**
   * The option the app suggests, as the time zone of the person's device. It leads the list under
   * [suggestedLabel], and is taken out of its own group. A value among none of the options does
   * nothing.
   */
  suggestedValue?: string
  /** The heading of the suggested option, as "From your device". */
  suggestedLabel?: string
  /** Draws the error border; pair it with SaField's `error`. */
  invalid?: boolean
  disabled?: boolean
  /**
   * A value the person reads and cannot change, marked with a lock in place of the chevron. Unlike
   * `disabled`, the field keeps the focus and is read by a screen reader; it does not open.
   */
  locked?: boolean
}

const props = withDefaults(defineProps<SaComboboxProps>(), {
  suggestedValue: undefined,
  suggestedLabel: undefined,
  invalid: false,
  disabled: false,
  locked: false
})

const model = defineModel<string>({ default: '' })

// Everything a caller says, `id` included, is said to the button, which is what SaField's `for`
// points at.
defineOptions({ inheritAttrs: false })

const { t } = useI18n()

const description = useFieldDescription()
const field = useFieldLabel()
const portalBody = usePortalBody()
const valueId = useId()

const open = ref(false)
// Whether the list opens as a sheet, read as it opens from the window the field is drawn in, which
// is a frame's own in the site's demos.
const sheet = ref(false)
const search = ref('')

const button = ref<HTMLButtonElement>()
const listbox = ref<InstanceType<typeof SaListbox>>()

const chosen = computed(() => props.options.find((option) => option.value === model.value))

/**
 * The value of the option emptying the field. No option the app passes holds it, since an empty
 * value is what nothing chosen is, and the list hands it back as nothing chosen.
 */
const CLEARED = ''

/**
 * The options in the order the list draws them: the way back to empty first, then the suggestion
 * under its heading, then the rest under their own. A search reads the options in the order the app
 * passed them, the suggestion among them, and the list's own matching drops "Clear" unless it is
 * what is typed.
 *
 * The set stays the same while a search is typed, only its order changing, since the list clears a
 * search whose set changes under it.
 */
const listed = computed<SaListboxOption[]>(() => {
  const clear: SaListboxOption[] =
    field?.value.optional && model.value !== ''
      ? [{ value: CLEARED, label: t('sa.combobox.clear') }]
      : []
  const suggested = props.options.find((option) => option.value === props.suggestedValue)
  if (search.value.trim() !== '' || !suggested) {
    return [...clear, ...props.options]
  }
  return [
    ...clear,
    { ...suggested, groupLabel: props.suggestedLabel },
    ...props.options.filter((option) => option !== suggested)
  ]
})

function show() {
  const view = button.value?.ownerDocument.defaultView
  sheet.value = !!view?.matchMedia(saListGrowsQuery()).matches
  search.value = ''
  open.value = true
}

function onPopoverOpen(opened: boolean) {
  if (opened && props.locked) {
    return
  }
  if (opened) {
    show()
  } else {
    open.value = false
  }
}

function onSelect(values: string[]) {
  if (!props.locked) {
    model.value = values[0] ?? ''
  }
  open.value = false
}

// A field the page locks while its list is open closes it: the list would offer a choice the field
// no longer takes.
watch(
  () => props.locked,
  (locked) => {
    if (locked) {
      open.value = false
    }
  }
)

// The overlay would focus the first thing it holds; the list knows where its focus belongs.
function onOpenAutoFocus(event: Event) {
  event.preventDefault()
  listbox.value?.focus()
}

// The sheet has no trigger of its own to give the focus back to.
function onSheetCloseAutoFocus(event: Event) {
  event.preventDefault()
  button.value?.focus()
}
</script>

<template>
  <PopoverRoot :open="open && !sheet" @update:open="onPopoverOpen">
    <PopoverTrigger as-child>
      <button
        ref="button"
        type="button"
        :aria-labelledby="field ? `${field.id} ${valueId}` : undefined"
        :aria-describedby="description"
        v-bind="$attrs"
        :disabled="disabled"
        :aria-disabled="locked || undefined"
        :aria-invalid="invalid || undefined"
        class="sa-control sa-control-focus sa-control-field flex w-full items-center gap-2 text-left"
        :class="[
          invalid ? 'border-danger' : '',
          locked ? 'bg-gray-50 enabled:cursor-default' : 'enabled:cursor-pointer'
        ]"
      >
        <span :id="valueId" class="flex min-w-0 flex-1 items-center gap-2">
          <template v-if="chosen">
            <span class="truncate">{{ chosen.label }}</span>
            <!-- Read between the label and the meta, and dropped from the layout. -->
            {{ ' ' }}
            <span v-if="chosen.meta" class="shrink-0 font-mono text-sm text-gray-500">{{
              chosen.meta
            }}</span>
          </template>
          <span v-else class="truncate text-gray-500">{{ placeholder }}</span>
        </span>
        <LockClosedIcon v-if="locked" class="size-4 shrink-0 text-gray-500" />
        <ChevronUpDownIcon v-else class="size-4 shrink-0 text-gray-500" />
      </button>
    </PopoverTrigger>

    <PopoverPortal :to="portalBody">
      <PopoverContent
        align="start"
        :side-offset="4"
        :collision-padding="16"
        class="sa-overlay-animated z-50 w-(--reka-popover-trigger-width) rounded-md"
        @open-auto-focus="onOpenAutoFocus"
      >
        <SaListbox
          ref="listbox"
          v-model:search="search"
          :options="listed"
          :selected="model === '' ? [] : [model]"
          :search-placeholder="searchPlaceholder"
          @select="onSelect"
        />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>

  <SaSheet
    :open="open && sheet"
    @close="open = false"
    @open-auto-focus="onOpenAutoFocus"
    @close-auto-focus="onSheetCloseAutoFocus"
  >
    <template #title>{{ field?.text }}</template>
    <SaListbox
      ref="listbox"
      v-model:search="search"
      fill
      :options="listed"
      :selected="model === '' ? [] : [model]"
      :search-placeholder="searchPlaceholder"
      @select="onSelect"
    />
  </SaSheet>
</template>
