# TableTime

<p class="caps-note">Common · shipped in <code>@sympauthy/design</code> as <code>SaTableTime</code></p>

The time a record happened, over the day it happened on, in a cell of a [Table](/components/table).

<script setup>
const events = [
  { id: '9c2d5b80', name: 'Sign-in refused', moment: '2026-11-10T07:41:03Z', time: '07:41:03', day: '10/11/2026' },
  { id: '4e7a19c3', name: 'Password reset', moment: '2026-11-10T07:36:12Z', time: '07:36:12', day: '10/11/2026' },
  { id: 'a64e0d28', name: 'Signed in', moment: '2026-11-09T23:23:09Z', time: '23:23:09', day: '09/11/2026' }
]
</script>

## Demo

<div class="demo vp-raw">
  <DemoModes :modes="['phone', 'desktop']" :height="320">
    <template #inline>
    <SaTable>
      <template #header>
        <SaTableHeader>Event</SaTableHeader>
        <SaTableHeader fit>Time</SaTableHeader>
      </template>
      <template #rows>
        <tr v-for="event in events" :key="event.id">
          <SaTableCell primary>{{ event.name }}</SaTableCell>
          <SaTableCell label="Time" fit><SaTableTime :moment="event.moment" :time="event.time" :day="event.day" /></SaTableCell>
        </tr>
      </template>
    </SaTable>
    </template>
    <SaTable>
      <template #header>
        <SaTableHeader>Event</SaTableHeader>
        <SaTableHeader fit>Time</SaTableHeader>
      </template>
      <template #rows>
        <tr v-for="event in events" :key="event.id">
          <SaTableCell primary>{{ event.name }}</SaTableCell>
          <SaTableCell label="Time" fit><SaTableTime :moment="event.moment" :time="event.time" :day="event.day" /></SaTableCell>
        </tr>
      </template>
    </SaTable>
  </DemoModes>
</div>

## Usage

- **The time of a record a list is read by**, as when a security event happened, where the time tells the records of one day apart and the day is read less often.
- **In a `SaTableCell`** given the column's name as its `label`, under a `fit` column, as for any date. The name is the screen's: "Time" on a list of security events.
- **Not for** a moment read as a day alone, as when a user was created: write it in the cell.

## Look

- **From `sm:`**: two lines that never wrap, both with tabular figures. The time, as `07:41:03`, in 14px `ink-900`, over the day, as `10/11/2026`, in 12px `ink-500`.
- **Below `sm:`**: one line beside the cell's label, the day then the time, in the 12px `ink-900` of every value there: "Time 10/11/2026 07:41:03".

## Content

- **The screen writes both lines**, in the format and the zone its operator reads moments in. The demo's dates say nothing of the format a screen writes.

## Accessibility

- **The moment is a machine-readable time** beside the words written for it, so that it is read as itself (WCAG 1.3.1).
- **The cell's `label` names it below `sm:`**, and the column's header from `sm:`, as for every cell of a [Table](/components/table).

## API

The consumer provides the moment and the two lines it writes of it.

| Name     | Type             | Default | Description                                   |
| -------- | ---------------- | ------- | --------------------------------------------- |
| `moment` | `Date \| string` |         | Required. The moment, or its ISO 8601 string. |
| `time`   | `string`         |         | Required. The time of day, as "07:41:03".     |
| `day`    | `string`         |         | Required. The day, as "10/11/2026".           |

## Related

- [Table](/components/table): the cell it goes in.
- [TableTimeRange](/components/table-time-range): the range a list of records drawn with it is read within.
