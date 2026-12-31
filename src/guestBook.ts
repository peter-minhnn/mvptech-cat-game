import { age, jobs, payEntry, type Game } from "./game.ts"
import { coats, type Coat } from "./coats.ts"
import { stallReceipt } from "./stallState.ts"

// Keep the same job order as the stamps, including the café at index zero.
export const favorites = ["chase", "ball", "nap", "chase", "ball", "nap"] as const
export type Activity = (typeof favorites)[number]
export const gifts = ["fish", "flower", "star"] as const
export type Gift = (typeof gifts)[number]
export type Trip = { gift: Gift; step: number; day?: number; coat?: Coat }
type Stamp = {
  job: number
  day: number
  read?: boolean
  reunion?: number
  photo?: { day: number; coat: Coat; activity: Activity }
  trip?: Trip
  recipe?: { day: number; step: 0 | 1 | 2 }
}
export type Pair = [number, number]
export type FairSetup = { guests: Pair; step: 1 | 2 | 3; firstRight: boolean }
export type GroupShot = { guests: Pair; day: number; coat: Coat; wave?: number }
export type GuestBook = {
  visits: Stamp[]
  display?: number
  invited?: number
  fair?: FairSetup
  groups?: GroupShot[]
  recipePage?: number
}

export function fairGuests(book?: GuestBook) {
  return book?.visits.filter((v) => v.trip?.day).map((v) => v.job) ?? []
}

export function photographed(book: GuestBook, [a, b]: Pair) {
  return book.groups?.some((photo) => photo.guests.includes(a) && photo.guests.includes(b)) ?? false
}

// Only keep pairs backed by two real trips, regardless of the order in the photo.
function restoreFair(book: GuestBook, saved: GuestBook, day: number) {
  const trips = new Map(book.visits.map((v) => [v.job, v.trip?.day]))
  function eligible(pair: Pair, when: number) {
    return (
      Array.isArray(pair) &&
      pair.length === 2 &&
      pair[0] !== pair[1] &&
      pair.every((job) => (trips.get(job) ?? Infinity) <= when) &&
      !photographed(book, pair)
    )
  }
  if (Array.isArray(saved.groups)) {
    for (const photo of saved.groups) {
      if (
        !photo ||
        !Number.isSafeInteger(photo.day) ||
        photo.day > day ||
        !coats.includes(photo.coat) ||
        !eligible(photo.guests, photo.day)
      )
        continue
      book.groups ??= []
      const shot: GroupShot = { guests: photo.guests, day: photo.day, coat: photo.coat }
      if (photo.wave === -1 || (photo.wave !== undefined && photo.guests.includes(photo.wave)))
        shot.wave = photo.wave
      book.groups.push(shot)
    }
  }
  const setup = saved.fair
  if (
    setup &&
    [1, 2, 3].includes(setup.step) &&
    typeof setup.firstRight === "boolean" &&
    eligible(setup.guests, day)
  ) {
    book.fair = { guests: setup.guests, step: setup.step, firstRight: setup.firstRight }
  }
}

// The opening needs only the small record, never the story text or artwork.
export function restoreBook(g: Game) {
  const cat = g.cat
  const visits: Stamp[] = []
  const day = Math.max(1, age(g))
  const validDay = (n: number) => Number.isSafeInteger(n) && n >= 1 && n <= day
  if (cat) {
    const book = cat.regulars
    if (!book) {
      // v1.13 wrote a receipt to the journal on payout. Read oldest first,
      // without replaying a job, its bonus or the daily shift count.
      const paid = new Map(jobs.map((_, i) => [payEntry(i), i]))
      for (let i = cat.log.length - 1; i >= 0 && paid.size; i--) {
        const entry = cat.log[i]
        const job = paid.get(entry?.text)
        if (job === undefined || !validDay(entry.day)) continue
        visits.push({ job, day: entry.day })
        paid.delete(entry.text)
      }
    } else if (Array.isArray(book.visits)) {
      for (const stamp of book.visits) {
        if (
          !Number.isInteger(stamp?.job) ||
          !jobs[stamp.job] ||
          !validDay(stamp.day) ||
          visits.some((v) => v.job === stamp.job)
        )
          continue
        const v: Stamp = { job: stamp.job, day: stamp.day }
        if (stamp.read === true) v.read = true
        if (stamp.reunion !== undefined && validDay(stamp.reunion) && stamp.reunion >= stamp.day)
          v.reunion = stamp.reunion
        const photo = stamp.photo
        if (
          v.reunion &&
          v.read &&
          photo &&
          validDay(photo.day) &&
          photo.day >= v.reunion &&
          coats.includes(photo.coat) &&
          photo.activity === favorites[v.job]
        )
          v.photo = { day: photo.day, coat: photo.coat, activity: photo.activity }
        const trip = stamp.trip
        if (v.photo && trip && gifts.includes(trip.gift) && Number.isInteger(trip.step)) {
          if (trip.step >= 0 && trip.step < 3) v.trip = { gift: trip.gift, step: trip.step }
          else if (
            trip.step === 3 &&
            trip.day !== undefined &&
            validDay(trip.day) &&
            trip.day >= v.photo.day &&
            trip.coat &&
            coats.includes(trip.coat)
          )
            v.trip = { gift: trip.gift, step: 3, day: trip.day, coat: trip.coat }
        }
        visits.push(v)
      }
    }
    if (visits.length) {
      cat.regulars = { visits }
      if (book?.fair || book?.groups) restoreFair(cat.regulars, book, day)
      const groups = cat.regulars.groups
      if (groups?.length && book) {
        for (const v of visits) {
          const card = book.visits.find((s) => s?.job === v.job)?.recipe
          if (
            card &&
            validDay(card.day) &&
            [0, 1, 2].includes(card.step) &&
            groups.some((photo) => photo.day <= card.day && photo.guests.includes(v.job))
          ) {
            v.recipe = { day: card.day, step: card.step }
          }
        }
        // v1.18 receipts predate cards. Only credit an unambiguous guest pair.
        if (!visits.some((v) => v.recipe)) {
          const text = stallReceipt(cat.name)
          const paid = cat.log.findLast((entry) => entry?.text === text && validDay(entry.day))
          if (paid) {
            const possible = groups.filter((photo) => photo.day <= paid.day)
            if (possible.length === 1)
              for (const v of visits) {
                if (possible[0].guests.includes(v.job)) v.recipe = { day: paid.day, step: 0 }
              }
          }
        }
        if (visits.some((v) => v.recipe && v.job === book.recipePage))
          cat.regulars.recipePage = book.recipePage
      }
      if (visits.some((v) => v.job === book?.display)) cat.regulars.display = book!.display
      if (visits.some((v) => v.job === book?.invited && v.read && v.reunion))
        cat.regulars.invited = book!.invited
    } else delete cat.regulars
  }
  const shift = g.shift
  if (!shift) return
  if (shift.job !== 0 || !visits.some((v) => v.job === shift.guest)) delete shift.guest
  if (shift.guest === undefined || !shift.started || !shift.round || shift.served !== true)
    delete shift.served
}
