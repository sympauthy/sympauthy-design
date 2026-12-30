<script lang="ts" setup>
import { computed, ref } from 'vue'
import SaAlert from './SaAlert.vue'
import SaLoadingState from './SaLoadingState.vue'
import { useSaAutoPageSize } from './useSaAutoPageSize'

/**
 * A list of records in one card: what narrows it, its rows or what it shows instead of them while it
 * waits, fails or holds nothing, and what pages it. Below `sm:` a row is laid out down rather than
 * across: the markup stays the table's own, so a column added to a screen reaches the phone with it.
 * A phone's card also ends with its rows, whatever it fills from `sm:`, since its list grows as it is
 * scrolled and a card stretched to the bottom of the screen would hold nothing but the space.
 *
 * A table handed no `header` is drawn without its header row, for rows whose values name themselves.
 */
const props = withDefaults(
  defineProps<{
    loading?: boolean
    error?: string | null
    empty?: boolean
    tableLayout?: 'fixed' | 'auto'
    /**
     * Fills the height of the parent from `sm:`: rows scroll inside the table while the header row
     * and the footer stay pinned. The parent must have a height set by the layout. Below `sm:` the
     * card ends with its rows, and the page scrolls.
     */
    fill?: boolean
    /** Derives the number of rows per page from the height available in [fill] mode, from `sm:`. */
    autoPageSize?: boolean
    minPageSize?: number
  }>(),
  {
    loading: false,
    error: null,
    empty: false,
    tableLayout: 'auto',
    fill: false,
    autoPageSize: false,
    minPageSize: 1
  }
)

const emit = defineEmits<{
  pageSizeChange: [size: number]
}>()

const viewport = ref<HTMLElement | null>(null)

useSaAutoPageSize(viewport, {
  enabled: () => props.fill && props.autoPageSize,
  minSize: props.minPageSize,
  onChange: (size) => emit('pageSizeChange', size)
})

const showsTable = computed(() => !props.loading && !props.error && !props.empty)
</script>

<template>
  <div
    class="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white"
    :class="fill ? 'sm:h-full sm:min-h-0' : ''"
  >
    <div
      v-if="$slots.toolbar"
      class="sa-table-toolbar flex shrink-0 flex-wrap items-center gap-2 border-b border-gray-200 p-3 sm:p-4"
    >
      <slot name="toolbar" />
    </div>

    <slot name="filters" />

    <!-- Positioned, since SaTableEnd hides its row whole and nothing inside the row can hold it. -->
    <div
      ref="viewport"
      class="relative overflow-x-auto"
      :class="{ 'sm:min-h-0 sm:flex-1 sm:overflow-y-auto': fill }"
    >
      <SaLoadingState v-if="loading" class="p-4" :centered="fill" />

      <div v-else-if="error" class="p-4">
        <SaAlert color="danger">
          {{ error }}
        </SaAlert>
      </div>

      <div
        v-else-if="empty"
        class="px-4 py-8 text-center"
        :class="fill ? 'sm:flex sm:h-full sm:items-center sm:justify-center' : ''"
      >
        <slot name="empty" />
      </div>

      <table
        v-else
        class="sa-table-as-cards w-full divide-y divide-gray-200"
        :class="[
          tableLayout === 'auto' ? 'table-auto' : 'table-fixed',
          fill ? 'sa-table-pinned-header' : ''
        ]"
      >
        <thead v-if="$slots.header" class="bg-gray-50">
          <tr>
            <slot name="header" />
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 bg-white [&>tr:hover]:bg-gray-50">
          <slot name="rows" />
        </tbody>
      </table>
    </div>

    <div v-if="$slots.footer" class="shrink-0 border-t border-gray-200 px-3 py-2 sm:px-4 sm:py-3">
      <slot name="footer" />
    </div>
  </div>
</template>
