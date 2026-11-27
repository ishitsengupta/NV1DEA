export const TIMEZONE = 'Asia/Kolkata'

export const ROLES = ['admin', 'hr', 'employee'] as const
export const LEAVE_TYPES = ['casual', 'sick', 'earned', 'unpaid'] as const
export const LEAVE_STATUSES = ['pending', 'approved', 'rejected'] as const
export const PAY_STATUSES = ['pending', 'paid'] as const

export type Role = (typeof ROLES)[number]
export type LeaveType = (typeof LEAVE_TYPES)[number]
export type LeaveStatus = (typeof LEAVE_STATUSES)[number]
export type PayStatus = (typeof PAY_STATUSES)[number]

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Admin',
  hr: 'HR',
  employee: 'Employee',
}

export const LEAVE_TYPE_LABELS: Record<LeaveType, string> = {
  casual: 'Casual',
  sick: 'Sick',
  earned: 'Earned',
  unpaid: 'Unpaid',
}

export const NAV_LINKS: Record<Role, { href: string; label: string }[]> = {
  admin: [
    { href: '/admin', label: 'Dashboard' },
    { href: '/admin/employees', label: 'Employees' },
    { href: '/admin/departments', label: 'Departments' },
    { href: '/admin/attendance', label: 'Attendance' },
    { href: '/admin/leaves', label: 'Leaves' },
    { href: '/admin/payroll', label: 'Payroll' },
  ],
  hr: [
    { href: '/hr', label: 'Dashboard' },
    { href: '/hr/attendance', label: 'Attendance' },
    { href: '/hr/leaves', label: 'Leaves' },
  ],
  employee: [
    { href: '/employee', label: 'Dashboard' },
    { href: '/employee/attendance', label: 'Attendance' },
    { href: '/employee/leaves', label: 'Leaves' },
    { href: '/employee/payslips', label: 'Payslips' },
    { href: '/employee/profile', label: 'Profile' },
  ],
}
