import { computed, reactive, ref, watch } from 'vue'

/** A range a list can be read within, each running back from the moment the list is read. */
export type SaTimeRangeKey = 'lastHour' | 'last24Hours' | 'last7Days' | 'last30Days' | 'allKept'

/** Seconds in an hour and in a day, which the ranges and the time kept are counted in. */
export const SA_HOUR = 60 * 60
export const SA_DAY = 24 * SA_HOUR

/** How far back each fixed range runs, in seconds. `allKept` runs back the time kept. */
const LENGTHS: Record<Exclude<SaTimeRangeKey, 'allKept'>, number> = {
  lastHour: SA_HOUR,
  last24Hours: SA_DAY,
  last7Days: 7 * SA_DAY,
  last30Days: 30 * SA_DAY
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
  /** The moment [key] starts from, for a read made at [at]. */
  startOf: (key: SaTimeRangeKey, at: Date) => Date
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
  /**
   * Called when the range is chosen, or when the range checked or how far back it runs changes with
   * [kept], which is when to read the list again.
   */
  onChange?: () => void
  /** The range the list starts on, such as one a link asked for. `last24Hours` by default. */
  initial?: SaTimeRangeKey
}

/**
 * Holds the time range of one list, for as long as the screen listing it lives. Call it in a
 * component's `setup`, or in an effect scope the caller stops: it watches [SaTimeRangeOptions.kept],
 * and a watch made outside either is never stopped.
 *
 * A range as long as the time kept or longer reads the same records as `allKept`, so it is not
 * offered. A range not offered is never checked: the longest range offered stands in for it, and the
 * list is asked for again, so that what it holds is always within the range the button names. The
 * range asked for is kept, so that one a link asked for before the time kept arrived is checked
 * once it is offered.
 */
export function useSaTimeRange(options: SaTimeRangeOptions): SaTimeRange {
  const kept = computed(() => {
    const seconds = options.kept()
    return seconds !== undefined && Number.isFinite(seconds) && seconds > 0 ? seconds : undefined
  })

  const ranges = computed<SaTimeRangeKey[]>(() => {
    const fixed = (Object.keys(LENGTHS) as (keyof typeof LENGTHS)[]).filter(
      (key) => kept.value === undefined || LENGTHS[key] < kept.value
    )
    return kept.value === undefined ? fixed : [...fixed, 'allKept']
  })

  const asked = ref<SaTimeRangeKey>(options.initial ?? 'last24Hours')
  const key = computed(() =>
    ranges.value.includes(asked.value) ? asked.value : ranges.value[ranges.value.length - 1]
  )

  function lengthOf(range: SaTimeRangeKey): number {
    // A list whose records are never deleted offers no `allKept`, and is read no further back than
    // the longest range it offers.
    return range === 'allKept' ? (kept.value ?? LENGTHS.last30Days) : LENGTHS[range]
  }

  let choosing = false

  // A range giving way to another, or `allKept` running back a new time kept, reads other records
  // than the list holds. A range chosen asks on its own, so this answers only what [kept] moves. It
  // runs as [kept] changes rather than before the next render, so that a read made straight after
  // never starts from a range no longer offered, and so that [choosing] still holds while it runs.
  watch(
    [key, () => lengthOf(key.value)],
    () => {
      if (!choosing) {
        options.onChange?.()
      }
    },
    { flush: 'sync' }
  )

  function choose(range: SaTimeRangeKey) {
    if (!ranges.value.includes(range)) {
      return
    }
    // The range already checked asks too: it has moved on with the clock since the list was read.
    choosing = true
    asked.value = range
    options.onChange?.()
    choosing = false
  }

  function startOf(range: SaTimeRangeKey, at: Date): Date {
    return new Date(at.getTime() - lengthOf(range) * 1000)
  }

  function start(): Date {
    return startOf(key.value, new Date())
  }

  return reactive({ ranges, key, kept, choose, lengthOf, startOf, start }) as SaTimeRange
}
