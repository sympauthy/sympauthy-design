/**
 * The words the components say the same on every screen, in English, under `sa` so that they never
 * meet an app's own keys. An app adds them to its messages as they are, beside its own.
 *
 * A word naming what is on a screen is not here: it stays a prop the app passes.
 */
export const SA_MESSAGES_EN = {
  sa: {
    appShell: {
      openMenu: 'Open menu'
    },
    breadcrumb: {
      label: 'Where you are',
      back: 'Back to {parent}'
    },
    combobox: {
      clear: 'Clear'
    },
    confirmDialog: {
      cancel: 'No, cancel'
    },
    copy: {
      copied: 'Copied',
      failed: 'Could not copy'
    },
    errorSummary: {
      title: 'Fix 1 field to continue | Fix {count} fields to continue'
    },
    field: {
      optional: '(optional)'
    },
    fieldRequirements: {
      met: '{rule}, met.',
      notMet: '{rule}, not met.'
    },
    listbox: {
      noMatch: 'Nothing matches'
    },
    loadingState: {
      label: 'Loading...'
    },
    pagination: {
      label: 'Pages',
      previous: 'Previous',
      next: 'Next',
      page: 'Page {page} of {totalPages}',
      range: 'Showing {from}-{to} of {total}'
    },
    passwordInput: {
      show: 'Show password'
    },
    sheet: {
      close: 'Close'
    },
    sidebar: {
      label: 'Main',
      close: 'Close menu'
    },
    sidebarAccount: {
      signOut: 'Sign out'
    },
    stepper: {
      label: 'Steps',
      position: 'Step {current} of {total}',
      /** What a screen reader hears for a done step, which leads back to it. */
      goBack: '{step}, done, go back to this step',
      /** The same, once the steps are locked and it leads nowhere. */
      done: '{step}, done',
      notStarted: '{step}, not started'
    },
    tableEnd: {
      loading: 'Loading more records...',
      end: '{total} record | All {total} records shown',
      retry: 'Retry'
    },
    tableFilters: {
      list: 'Active filters',
      clear: 'Clear filters',
      add: 'Add filter',
      searchFields: 'Search fields',
      searchValues: 'Search values',
      operator: 'Condition',
      value: 'Value',
      choose: 'Choose...',
      addValue: 'Add a value',
      yes: 'Yes',
      no: 'No',
      remove: 'Remove the {field} filter',
      /** What an operator reads over a quantity or a text. */
      operators: {
        eq: 'is',
        ne: 'is not',
        lt: 'is less than',
        lte: 'is at most',
        gt: 'is more than',
        gte: 'is at least',
        in: 'is one of',
        contains: 'contains',
        starts_with: 'starts with',
        is_null: 'is empty'
      },
      /** The comparisons over a `date` or a `date_time`, which read as a moment. */
      dateOperators: {
        eq: 'is on',
        ne: 'is not on',
        lt: 'is before',
        lte: 'is on or before',
        gt: 'is after',
        gte: 'is on or after'
      }
    },
    tableHeader: {
      filtered: 'Filtered'
    },
    tableSort: {
      sort: 'Sort',
      search: 'Search orders',
      ascending: 'ascending',
      descending: 'descending'
    },
    tagsInput: {
      remove: 'Remove {value}'
    },
    timeRange: {
      /** What names the control and its menu. */
      label: 'Time',
      current: 'Time: {range}',
      ranges: {
        lastHour: 'Last hour',
        last24Hours: 'Last 24 hours',
        last7Days: 'Last 7 days',
        last30Days: 'Last 30 days',
        /** How long a record is kept, worded by the units below. */
        allKept: 'All kept ({duration})'
      },
      /** What the button says below `sm:`, where it shares its line: the range's length alone. */
      short: {
        lastHour: 'Last hour',
        last24Hours: '24 hours',
        last7Days: '7 days',
        last30Days: '30 days',
        allKept: 'All kept'
      },
      /** The hint of the last hour: the time now, then the time an hour ago. */
      backTo: '{now} back to {start}',
      since: 'since {start}',
      days: '{count} day | {count} days',
      hours: '{count} hour | {count} hours',
      minutes: '{count} minute | {count} minutes',
      seconds: '{count} second | {count} seconds'
    }
  }
}

/** The shape of the package's words in any language: the English's, every key held. */
export type SaMessages = typeof SA_MESSAGES_EN
