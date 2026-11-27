import { z } from 'zod'
import { ROLES } from '@/lib/constants'

export const idSchema = z.uuid('Invalid id')

export const createEmployeeSchema = z.object({
  full_name: z.string().trim().min(2, 'Name is too short'),
  email: z.email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(ROLES),
  department_id: z.uuid().nullable().optional(),
  position: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  salary: z.number().min(0, 'Salary cannot be negative'),
})

export const updateEmployeeSchema = createEmployeeSchema.omit({
  email: true,
  password: true,
})

// what an employee can edit about themselves
export const updateMyProfileSchema = z.object({
  full_name: z.string().trim().min(2, 'Name is too short'),
  phone: z.string().trim().optional(),
})

export const departmentSchema = z.object({
  name: z.string().trim().min(2, 'Name is too short').max(60, 'Name is too long'),
})

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>
export type UpdateMyProfileInput = z.infer<typeof updateMyProfileSchema>
export type DepartmentInput = z.infer<typeof departmentSchema>
