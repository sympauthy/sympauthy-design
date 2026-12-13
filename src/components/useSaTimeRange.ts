import { computed, reactive, ref, watch } from 'vue'

/** A range a list can be read within, each running back from the moment the list is read. */
export type SaTimeRangeKey = 'lastHour' | 'last24Hours' | 'last7Days' | 'last30Days' | 'allKept'

const HOUR = 60 * 60
const DAY = 24 * HOUR

/** How far back each fixed range runs, in seconds. `allKept` runs back the time kept. */
const LENGTHS: Record<Exclude<SaTimeRangeKey, 'allKept'>, number> = {
  lastHour: HOUR,
  last24Hours: DAY,
  last7Days: 7 * DAY,
  last30Days: 30 * DAY
}

/**
 * The time range one list is read within. This is what plugs a list into `SaTableTimeRange`:
 * whoever holds the records holds one of these, says how long a record is kept, and calls [start]
 * each time it reads them.
 */
export interface SaTimeRange {
  /** The ranges the menu offers, in order, from the shortest. */
  readonly ranges: SaTimeRangeKey[]
  /** The range checked, which is always one of [ranges]. */
  readonly key: SaTimeRangeKey
  /** How long a record is kept, in seconds, or nothing where records are never deleted. */
  readonly kept: number | undefined
  /** Checks [key] and asks for the list again, even where it was already checked. */
  choose: (key: SaTimeRangeKey) => void
  /** How far back [key] runs, in seconds. */
  lengthOf: (key: SaTimeRangeKey) => number
  /**
   * The moment the checked range starts from, worked out now from the clock. Call it each time the
   * list is read from its first record, and keep what it answered for the pages that follow.
   */
  start: () => Date
}

export interface SaTimeRangeOptions {
  /**
   * How long a record is kept, in seconds, or nothing where records are never deleted. Read when
   * needed rather than once, since a deployment's configuration may arrive after the screen.
   */
  kept: () => number | undefined
  /** Called when the range is chosen or gives way, which is when to read the list again. */
  onChange?: () => void
  /** The range the list starts on, such as one a link asked for. `last24Hours` by default. */
  initial?: SaTimeRangeKey
}

/**
 * Holds the time range of one list, for as long as the screen listing it lives.
 *
 * A range as long as the time kept or longer reads the same records as `allKept`, so it is not
 * offered. A range not offered is never checked: a list starting on one starts on the longest range
 * offered instead, and one that stops being offered gives way to it and asks for the list again, so
 * that what the list holds is always within the range the button names.
 */
export function useSaTimeRange(options: SaTimeRangeOptions): SaTimeRange {
  const kept = computed(() => {
    const seconds = options.kept()
    return seconds !== undefined && seconds > 0 ? seconds : undefined
  })

  const ranges = computed<SaTimeRangeKey[]>(() => {
    const fixed = (Object.keys(LENGTHS) as (keyof typeof LENGTHS)[]).filter(
      (key) => kept.value === undefined || LENGTHS[key] < kept.value
    )
    return kept.value === undefined ? fixed : [...fixed, 'allKept']
  })

  const offered = (key: SaTimeRangeKey) => ranges.value.includes(key)
  const longest = () => ranges.value[ranges.value.length - 1]

  const initial = options.initial ?? 'last24Hours'
  const key = ref<SaTimeRangeKey>(offered(initial) ? initial : longest())

  watch(ranges, () => {
    if (!offered(key.value)) {
      key.value = longest()
      options.onChange?.()
    }
  })

  function lengthOf(range: SaTimeRangeKey): number {
    // A list whose records are never deleted offers no `allKept`, and is read no further back than
    // the longest range it offers.
    return range === 'allKept' ? (kept.value ?? LENGTHS.last30Days) : LENGTHS[range]
  }

  function choose(range: SaTimeRangeKey) {
    if (!offered(range)) {
      return
    }
    // The range already checked asks too: it has moved on with the clock since the list was read.
    key.value = range
    options.onChange?.()
  }

  function start(): Date {
    return new Date(Date.now() - lengthOf(key.value) * 1000)
  }

  return reactive({ ranges, key, kept, choose, lengthOf, start }) as SaTimeRange
}
