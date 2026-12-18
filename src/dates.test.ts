import { describe, expect, it } from 'vitest'
import { calendarDaysBetween, formatCountdown, pluralizePl } from './dates'

it('liczy dni kalendarzowe także przez jesienną i wiosenną zmianę czasu', () => {
  expect(calendarDaysBetween('2026-10-26', '2026-10-24')).toBe(2)
  expect(calendarDaysBetween('2026-03-30', '2026-03-28')).toBe(2)
  expect(calendarDaysBetween('2026-10-24', '2026-10-24')).toBe(0)
  expect(calendarDaysBetween('2026-10-23', '2026-10-24')).toBe(-1)
})

describe('polska odmiana i odliczanie', () => {
  it('dobiera poprawną formę rzeczownika dla liczb całkowitych', () => {
    expect(pluralizePl(0, 'zadanie', 'zadania', 'zadań')).toBe('zadań')
    expect(pluralizePl(1, 'zadanie', 'zadania', 'zadań')).toBe('zadanie')
    expect(pluralizePl(2, 'zadanie', 'zadania', 'zadań')).toBe('zadania')
    expect(pluralizePl(4, 'zadanie', 'zadania', 'zadań')).toBe('zadania')
    expect(pluralizePl(5, 'zadanie', 'zadania', 'zadań')).toBe('zadań')
    expect(pluralizePl(12, 'zadanie', 'zadania', 'zadań')).toBe('zadań')
    expect(pluralizePl(22, 'zadanie', 'zadania', 'zadań')).toBe('zadania')
    expect(pluralizePl(1, 'termin', 'terminy', 'terminów')).toBe('termin')
    expect(pluralizePl(3, 'termin', 'terminy', 'terminów')).toBe('terminy')
    expect(pluralizePl(14, 'termin', 'terminy', 'terminów')).toBe('terminów')
  })

  it('formatuje etykiety odliczania do zaliczenia', () => {
    expect(formatCountdown(-2)).toBe('minęło')
    expect(formatCountdown(0)).toBe('dziś')
    expect(formatCountdown(1)).toBe('jutro')
    expect(formatCountdown(5)).toBe('za 5 dni')
  })
})
