import { TIMEZONE } from '@/lib/constants'

export const todayISO = (now: Date) =>
  now.toLocaleDateString('en-CA', {
    timeZone: TIMEZONE,
  })

export const currentMonth = (today: string) =>
  today.slice(0, 7)