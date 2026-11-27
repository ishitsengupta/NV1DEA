import { z } from 'zod'
import { LEAVE_TYPES, LEAVE_STATUSES } from '@/lib/constants'

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick a date')

export const leaveSchema = z
  .object({
    type: z.enum(LEAVE_TYPES),
    start_date: date,
    end_date: date,
    reason: z.string().trim().max(500, 'Max 500 characters').optional(),
  })
  .refine((v) => v.end_date >= v.start_date, {
    message: 'End date cannot be before start date',
    path: ['end_date'],
  })

export const leaveReviewSchema = z.enum(['approved', 'rejected'])
export const leaveFilterSchema = z.enum(LEAVE_STATUSES).optional()

export type LeaveInput = z.infer<typeof leaveSchema>
