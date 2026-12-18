// Compare calendar dates independently of the daylight saving offset.
export function calendarDaysBetween(date: string, reference: string): number {
  return (Date.parse(date + 'T00:00:00Z') - Date.parse(reference + 'T00:00:00Z')) / 86_400_000
}

export function pluralizePl(count: number, one: string, few: string, many: string): string {
  const abs = Math.abs(count)
  if (abs === 1) return one
  const mod10 = abs % 10
  const mod100 = abs % 100
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}

export function formatCountdown(days: number): string {
  if (days < 0) return 'minęło'
  if (days === 0) return 'dziś'
  if (days === 1) return 'jutro'
  return `za ${days} ${pluralizePl(days, 'dzień', 'dni', 'dni')}`
}

const longDateFormatter = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long' })
const dayFormatter = new Intl.DateTimeFormat('pl-PL', { day: '2-digit' })
const shortMonthFormatter = new Intl.DateTimeFormat('pl-PL', { month: 'short' })

export function formatDate(date: string): string {
  return longDateFormatter.format(new Date(date + 'T12:00:00'))
}

export function formatDay(date: string): string {
  return dayFormatter.format(new Date(date + 'T12:00:00'))
}

export function formatMonthShort(date: string): string {
  return shortMonthFormatter.format(new Date(date + 'T12:00:00')).replace('.', '')
}
