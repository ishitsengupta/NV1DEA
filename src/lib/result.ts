import type { ActionResult } from '@/types'

export const ok = (): ActionResult => ({ success: true })
export const fail = (error: string): ActionResult => ({ success: false, error })
