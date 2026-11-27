import type { Role, LeaveType, LeaveStatus, PayStatus } from '@/lib/constants'

export type { Role, LeaveType, LeaveStatus, PayStatus }

// every mutating server action returns this, check `success` then use `error`
export type ActionResult =
  | { success: true; error?: undefined }
  | { success: false; error: string }

export interface Department {
  id: string
  name: string
  created_at: string
  profiles?: { count: number }[] // from listDepartments()
}

export interface Profile {
  id: string
  email: string
  full_name: string
  role: Role
  department_id: string | null
  position: string | null
  phone: string | null
  salary: number
  hire_date: string | null
  is_active: boolean
  created_at: string
  departments?: { name: string } | null
}

export interface Attendance {
  id: string
  employee_id: string
  date: string
  check_in: string
  check_out: string | null
  profiles?: { full_name: string; departments?: { name: string } | null }
}

export interface Leave {
  id: string
  employee_id: string
  type: LeaveType
  start_date: string
  end_date: string
  reason: string | null
  status: LeaveStatus
  reviewed_by: string | null
  created_at: string
  profiles?: { full_name: string; departments?: { name: string } | null }
}

export interface Payroll {
  id: string
  employee_id: string
  month: string
  base_salary: number
  bonus: number
  deductions: number
  net_pay: number
  status: PayStatus
  created_at: string
  profiles?: { full_name: string; departments?: { name: string } | null }
}
