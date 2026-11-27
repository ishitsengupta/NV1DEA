import { z } from 'zod'

// "2026-11"
export const monthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Invalid month')

export const payrollAdjustSchema = z.object({
  bonus: z.number().min(0, 'Bonus cannot be negative'),
  deductions: z.number().min(0, 'Deductions cannot be negative'),
})

export type PayrollAdjustInput = z.infer<typeof payrollAdjustSchema>
