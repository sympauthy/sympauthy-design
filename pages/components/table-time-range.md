# TableTimeRange

<p class="caps-note">Common · shipped in <code>@sympauthy/design</code> as <code>SaTableTimeRange</code> and <code>useSaTimeRange</code></p>

The time range a [Table](/components/table) of timestamped records is read within: a button in its toolbar naming the range, over a menu of the ranges, one always set.

<script setup>
import { computed, reactive, ref } from 'vue'
import { useSaFilters, useSaTimeRange } from '../../src/index'
import { ArrowPathIcon, SearchIcon } from '../.vitepress/theme/demo-icons'
const DAY = 24 * 60 * 60
const keptChoices = { '90d': 90 * DAY, '30d': 30 * DAY, '36h': 36 * 60 * 60, '12h': 12 * 60 * 60, '90m': 90 * 60, none: undefined }
const keptChoice = ref('90d')
const kept = () => keptChoices[keptChoice.value]
// What the admin writes in its operator's format and zone, written here as the canvas does.
const pad = (n) => String(n).padStart(2, '0')
const format = (moment, style) => {
  const day = `${pad(moment.getDate())}/${pad(moment.getMonth() + 1)}`
  const time = `${pad(moment.getHours())}:${pad(moment.getMinutes())}`
  return style === 'time' ? time : style === 'date' ? day : `${day} ${time}`
}
const writeTime = (moment) => `${pad(moment.getHours())}:${pad(moment.getMinutes())}:${pad(moment.getSeconds())}`
const writeDay = (moment) => `${pad(moment.getDate())}/${pad(moment.getMonth() + 1)}/${moment.getFullYear()}`
const NAMES = ['Sign-in refused', 'Signed in', 'Password reset', 'Grant revoked', 'Client authentication refused']
// What a server keeps, each further back than the one before, written as the page loads.
// The demo is drawn in the reader's browser alone: a page built ahead would show the build's clock.
const loaded = Date.now()
const events = Array.from({ length: 380 }, (_, i) => ({
  id: `event-${i}`,
  name: NAMES[i % NAMES.length],
  outcome: NAMES[i % NAMES.length].endsWith('refused') ? 'failed' : 'succeeded',
  at: new Date(loaded - (i * i * 60 + 30) * 1000)
}))
const fields = [
  { field: 'outcome', name: 'Outcome', type: 'enum', operators: ['eq'], values: [{ value: 'succeeded', name: 'Succeeded' }, { value: 'failed', name: 'Failed' }] }
]
const PAGE_SIZE = 5
function newList(initial) {
  const list = reactive({ page: 0, since: new Date(loaded) })
  // A read from the first record takes the moment its range starts from; its pages keep it.
  list.read = () => {
    list.since = list.timeRange.start()
    list.page = 0
  }
  list.timeRange = useSaTimeRange({ kept, initial, onChange: () => list.read() })
  list.filters = useSaFilters({ fields: () => fields, onChange: () => list.read() })
  list.inRange = computed(() => events.filter((event) => event.at >= list.since))
  list.matching = computed(() => list.inRange.filter((event) => list.filters.complete.every((c) => event[c.field] === c.value)))
  list.rows = computed(() => list.matching.slice(list.page * PAGE_SIZE, (list.page + 1) * PAGE_SIZE))
  list.pages = computed(() => Math.max(1, Math.ceil(list.matching.length / PAGE_SIZE)))
  list.read()
  return list
}
const list = newList()
const week = newList('last7Days')
</script>

## Demo

<div class="demo vp-raw">
  <ClientOnly>
  <div class="mb-4 max-w-60">
    <SaField label="Time kept" for="demo-kept">
      <SaSelect id="demo-kept" v-model="keptChoice">
        <option value="90d">90 days</option>
        <option value="30d">30 days</option>
        <option value="36h">36 hours</option>
        <option value="12h">12 hours</option>
        <option value="90m">90 minutes</option>
        <option value="none">Never deleted</option>
      </SaSelect>
    </SaField>
  </div>
  <DemoModes :modes="['phone', 'tablet', 'desktop']" :height="640">
    <template #inline>
    <div class="flex flex-col gap-6">
      <SaTable :empty="list.matching.length === 0">
        <template #toolbar>
          <SaInput class="min-w-0 flex-1 basis-60" :icon="SearchIcon" placeholder="Search by account or event ID" aria-label="Search security events" />
          <SaTableTimeRange :time-range="list.timeRange" :format="format" />
          <SaTableFilterPicker :filters="list.filters" />
          <SaButton variant="secondary" label="Refresh" :icon="ArrowPathIcon" icon-only @click="list.read()" />
        </template>
        <template #filters>
          <SaTableFilters :filters="list.filters">
            <template #summary><strong class="font-semibold text-gray-900">{{ list.matching.length }} of {{ list.inRange.length }} events</strong> match</template>
          </SaTableFilters>
        </template>
        <template #header>
          <SaTableHeader>Event</SaTableHeader>
          <SaTableHeader fit :filtered="list.filters.isFiltered('outcome')">Outcome</SaTableHeader>
          <SaTableHeader fit>Time</SaTableHeader>
        </template>
        <template #rows>
          <tr v-for="event in list.rows" :key="event.id">
            <SaTableCell primary>{{ event.name }}</SaTableCell>
            <SaTableCell label="Outcome" label-hidden fit><SaTag :color="event.outcome === 'failed' ? 'red' : 'green'">{{ event.outcome === 'failed' ? 'Failed' : 'Succeeded' }}</SaTag></SaTableCell>
            <SaTableCell label="Time" fit><SaTableTime :moment="event.at" :time="writeTime(event.at)" :day="writeDay(event.at)" /></SaTableCell>
          </tr>
        </template>
        <template #empty><p class="text-sm text-gray-500">No event matches these filters.</p></template>
        <template #footer>
          <SaPagination :page="list.page" :total-pages="list.pages" :size="PAGE_SIZE" :total="list.matching.length" @page-change="list.page = $event" />
        </template>
      </SaTable>
      <p class="text-sm text-gray-500">Read from {{ writeDay(list.since) }} {{ writeTime(list.since) }}.</p>
      <SaTable>
        <template #toolbar>
          <SaInput class="min-w-0 flex-1 basis-60" :icon="SearchIcon" placeholder="Search by account or event ID" aria-label="Search security events" />
          <SaTableTimeRange :time-range="week.timeRange" :format="format" />
        </template>
        <template #rows>
          <tr><SaTableCell primary>{{ week.inRange.length }} events in this range, read from {{ writeDay(week.since) }} {{ writeTime(week.since) }}.</SaTableCell></tr>
        </template>
      </SaTable>
    </div>
    </template>
    <SaTable :empty="list.matching.length === 0">
      <template #toolbar>
        <SaInput class="min-w-0 flex-1 basis-60" :icon="SearchIcon" placeholder="Search by account or event ID" aria-label="Search security events" />
        <SaTableTimeRange :time-range="list.timeRange" :format="format" />
        <SaTableFilterPicker :filters="list.filters" />
        <SaButton variant="secondary" label="Refresh" :icon="ArrowPathIcon" icon-only @click="list.read()" />
      </template>
      <template #filters>
        <SaTableFilters :filters="list.filters">
          <template #summary><strong class="font-semibold text-gray-900">{{ list.matching.length }} of {{ list.inRange.length }} events</strong> match</template>
        </SaTableFilters>
      </template>
      <template #header>
        <SaTableHeader>Event</SaTableHeader>
        <SaTableHeader fit :filtered="list.filters.isFiltered('outcome')">Outcome</SaTableHeader>
        <SaTableHeader fit>Time</SaTableHeader>
      </template>
      <template #rows>
        <tr v-for="event in list.rows" :key="event.id">
          <SaTableCell primary>{{ event.name }}</SaTableCell>
          <SaTableCell label="Outcome" label-hidden fit><SaTag :color="event.outcome === 'failed' ? 'red' : 'green'">{{ event.outcome === 'failed' ? 'Failed' : 'Succeeded' }}</SaTag></SaTableCell>
          <SaTableCell label="Time" fit><SaTableTime :moment="event.at" :time="writeTime(event.at)" :day="writeDay(event.at)" /></SaTableCell>
        </tr>
      </template>
      <template #empty><p class="text-sm text-gray-500">No event matches these filters.</p></template>
      <template #footer>
        <SaPagination :page="list.page" :total-pages="list.pages" :size="PAGE_SIZE" :total="list.matching.length" @page-change="list.page = $event" />
      </template>
    </SaTable>
  </DemoModes>
  </ClientOnly>
</div>

## Usage

- **A list of timestamped records read a stretch of time at a time**, as a server's security events, which a screen never reads all of at once.
- **`useSaTimeRange`**: what plugs a list into its range. Whoever holds the records holds one, says how long a record is kept, and calls `start` each time it reads its list from the first record: as it first loads, on Refresh, when a filter or the order changes, and on `onChange`. Turning its pages, or a phone's list growing as it is scrolled, keeps the moment the read they belong to started from, so that its pages do not shift under it. Call it in a component's `setup`, or in an effect scope the screen stops, since it watches the time kept.
- **`SaTableTimeRange`** in the table's `#toolbar`: right after the search field, before what adds a filter.
- **`kept`**: how long the deployment keeps a record, which the screen reads from its configuration. A list whose records are never deleted gives none.
- **`initial`**: the range a list starts on, such as one a link asked for or a list returned to, read back from `key`. A list otherwise starts on "Last 24 hours". A range the time kept rules out while it has not arrived is checked once it does.
- **The count a screen writes** under its filters and in its footer counts within the range, as "3 of 1,284 events match".
- **Not for** a range a person types: two [TableFilters](/components/table-filters) over one date field still ask for one, and the two narrow the list within the range.
- **Not for** the actions of a page: the menu chooses rather than acts, which is what a [Menu](/components/menu) does.

## Look

- **Button**: a secondary [Button](/components/button): a calendar, the checked range's name, then a chevron.
- **Below `sm:`**: the button shares the toolbar's second line with the other controls, in equal parts, as the [Table](/components/table)'s toolbar lays them out. It says the range's length alone, without its chevron.
- **Menu**: `.sa-menu`, at least 256px wide and at most the screen's width less `space-4` on each side, 4px under the button and aligned on its start, `space-1` inside above and below.
- **Range**: `.sa-menu-item` in `ink-900`: its name on the left, its hint on the right in 12px `ink-500` with tabular figures and never wrapped, then a 16px check in `primary` on the checked range, its place kept on the others.
- **Checked range**: `primary-subtle`, its name at weight 500.

## Behavior

- **Hover and keyboard**: the highlighted range takes the [Menu](/components/menu)'s `ink-100`, the checked one too; the check and the weight still say which is checked.
- **Choosing a range**: checks it, closes the menu, changes the button's words, and calls `onChange`. Choosing the range already checked calls it too, since the range has moved on with the clock.
- **A range moves with the clock**: it runs back a fixed length from the moment `start` is called, an hour, 24 hours, 7 × 24 hours, 30 × 24 hours, or the time kept. "Last hour" is the hour before the list was read, not the hour before it was chosen, and Refresh shows the newest records without the range being chosen again.
- **The hints**: worked out each time the menu opens, naming the moments a read made then would start from. A hint naming a day names the day the range's start falls on.
- **A range as long as the time kept or longer** is not offered, since it would read the same records as "All kept": a record kept 30 days offers "Last hour", "Last 24 hours", "Last 7 days" and "All kept (30 days)".
- **A range not offered is never checked.** The longest range offered stands in for it, whether a list starts on it or it stops being offered since the screen hands in a new time kept. The range asked for is kept, and checked again once a new time kept offers it.
- **A new time kept**: where it changes the range checked, or how far back "All kept" runs, `onChange` is called, so that the list is always read within the range the button names.
- **No time kept**: no "All kept", and the list is read no further back than "Last 30 days".
- **Filters**: a range is always set, so it never appears in the [TableFilters](/components/table-filters) band, and "Clear filters" leaves it as it is.
- **Keyboard**: the arrow keys move through the ranges, Enter or Space checks one, Escape closes the menu.
- **Motion**: `.sa-overlay-animated`.

## Content

- **Every word but the moments is the package's**: "Last hour", "Last 24 hours", "Last 7 days", "Last 30 days" and "All kept (90 days)"; below `sm:` "Last hour", "24 hours", "7 days", "30 days" and "All kept"; "back to", "since", and "Time" naming the control and its menu.
- **The time kept is worded in the largest unit it is a whole number of**: "All kept (90 days)", "All kept (36 hours)", "All kept (90 minutes)", then seconds, plural included.
- **The hints**: the last hour's is the time now "back to" the time an hour ago, as "07:41 back to 06:41". The last 24 hours' is "since" the day and time it starts, as "since 09/11 07:41"; the others' "since" the day it starts, as "since 03/11".
- **The screen writes every moment**, through `format`, in the format and the zone its operator reads them in. The package works out each moment and asks for it as a `time`, a `dateTime` or a `date`. The demo's dates say nothing of the format a screen writes.

## Accessibility

- **The button is named "Time: " and the range**, as "Time: Last 24 hours", at every width; the words it shows below `sm:` are part of that name (WCAG 2.5.3).
- **The ranges are a menu of radio items named "Time"**, one checked, so that a screen reader says which is chosen (WCAG 4.1.2). The primitive sets the roles, the keyboard and where focus goes.
- **A hint holds 4.5:1 on the checked fill and on the highlight**, in light and dark (WCAG 1.4.3).

## API

The consumer provides how long a record is kept, how a moment is written, and what reads its list again; it calls `start` when it does. The component draws its other words from the package's, in the app's language (see [Using in the apps](/using-in-apps#the-package-s-words)).

### SaTableTimeRange

| Name        | Type             | Default | Description                               |
| ----------- | ---------------- | ------- | ----------------------------------------- |
| `timeRange` | `SaTimeRange`    |         | Required. What `useSaTimeRange` holds.    |
| `format`    | `SaMomentFormat` |         | Required. Writes a moment, for the hints. |

`SaMomentFormat` is `(moment: Date, style: SaMomentStyle) => string`, where `SaMomentStyle` is `'time'`, `'dateTime'` or `'date'`.

### useSaTimeRange

`useSaTimeRange(options)` answers a `SaTimeRange`, the one handed to the component.

| Option     | Type                        | Description                                                                      |
| ---------- | --------------------------- | -------------------------------------------------------------------------------- |
| `kept`     | `() => number \| undefined` | Required. How long a record is kept, in seconds, or nothing where it never goes. |
| `onChange` | `() => void`                | A range was chosen, or the time kept moved the range: read the list again.       |
| `initial`  | `SaTimeRangeKey`            | The range it starts on. `'last24Hours'` where none is given.                     |

| Member     | Type                  | Description                                                          |
| ---------- | --------------------- | -------------------------------------------------------------------- |
| `ranges`   | `SaTimeRangeKey[]`    | The ranges offered, from the shortest.                               |
| `key`      | `SaTimeRangeKey`      | The range checked, to start a list returned to on it.                |
| `kept`     | `number \| undefined` | How long a record is kept, in seconds.                               |
| `choose`   | `(key) => void`       | Checks a range and calls `onChange`.                                 |
| `lengthOf` | `(key) => number`     | How far back a range runs, in seconds.                               |
| `startOf`  | `(key, at) => Date`   | The moment a range starts from, for a read made at `at`.             |
| `start`    | `() => Date`          | The moment the checked range starts from, now: call it on each read. |

`SaTimeRangeKey` is `'lastHour'`, `'last24Hours'`, `'last7Days'`, `'last30Days'` or `'allKept'`.

## Related

- [Menu](/components/menu): the menu of actions it is drawn like, and the highlight it takes.
- [Button](/components/button): the button it opens from.
- [Table](/components/table): the toolbar it goes in.
- [TableFilters](/components/table-filters): the band it stays out of, and the date filters it does not replace.
- [TableTime](/components/table-time): what draws the time of each record it reads.
