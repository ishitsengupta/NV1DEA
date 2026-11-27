import "server-only"

import { subDays, format } from "date-fns"
import { requireRole } from "@/lib/auth"
import { todayISO, currentMonth } from '@/lib/date'

// numbers + chart-ready arrays for the admin and hr dashboards
export async function getStaffDashboard(today: string) {
  const { supabase, profile } = await requireRole(['admin', 'hr'])

  const from = format(
    subDays(new Date(`${today}T00:00:00`), 6),
    'yyyy-MM-dd'
  )

  const [emps, depts, att, leaves] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('profiles').select('departments(name)').eq('is_active', true),
    supabase.from('attendance').select('date').gte('date', from),
    supabase.from('leaves').select('status'),
  ])
  for (const r of [emps, depts, att, leaves]) if (r.error) throw new Error(r.error.message)

  const byDept: Record<string, number> = {}
  depts.data?.forEach((p: any) => {
    const name = p.departments?.name ?? 'Unassigned'
    byDept[name] = (byDept[name] ?? 0) + 1
  })

  // last 7 days, oldest first, zero filled
  const attendanceLast7Days = Array.from({ length: 7 }, (_, i) => {
    const d = subDays(new Date(`${today}T00:00:00`), 6 - i)
    const key = format(d, 'yyyy-MM-dd')
    return {
      date: key,
      label: format(d, 'EEE'),
      present: att.data?.filter((a) => a.date === key).length ?? 0,
    }
  })

  const leaveCounts: Record<string, number> = { pending: 0, approved: 0, rejected: 0 }
  leaves.data?.forEach((l) => { leaveCounts[l.status]++ })

  // payroll numbers are admin only
  let payrollThisMonth: { total: number; paid: number; pending: number } | null = null
  if (profile.role === 'admin') {
    const { data } = await supabase.from('payroll')
      .select('net_pay, status').eq('month', `${today.slice(0, 7)}-01`)
    payrollThisMonth = { total: 0, paid: 0, pending: 0 }
    data?.forEach((p) => {
      payrollThisMonth!.total += Number(p.net_pay)
      payrollThisMonth![p.status as 'paid' | 'pending'] += Number(p.net_pay)
    })
  }

  return {
    totalEmployees: emps.count ?? 0,
    presentToday: attendanceLast7Days[6].present,
    pendingLeaves: leaveCounts.pending,
    headcountByDept: Object.entries(byDept).map(([name, value]) => ({ name, value })),
    attendanceLast7Days,
    leavesByStatus: Object.entries(leaveCounts).map(([status, count]) => ({ status, count })),
    payrollThisMonth,
  }
}

export async function getMyDashboard(today: string) {
  const { supabase, user } = await requireRole(['admin', 'hr', 'employee'])

  const monthStart = `${today.slice(0, 7)}-01`

  const [todayRow, monthAtt, pending, payslip] = await Promise.all([
    supabase.from('attendance').select('*').eq('employee_id', user.id).eq('date', today).maybeSingle(),
    supabase.from('attendance').select('*', { count: 'exact', head: true }).eq('employee_id', user.id).gte('date', monthStart),
    supabase.from('leaves').select('*', { count: 'exact', head: true }).eq('employee_id', user.id).eq('status', 'pending'),
    supabase.from('payroll').select('*').eq('employee_id', user.id).order('month', { ascending: false }).limit(1).maybeSingle(),
  ])
  for (const r of [todayRow, monthAtt, pending, payslip]) if (r.error) throw new Error(r.error.message)

  return {
    today: todayRow.data,            // null = not checked in yet
    daysPresentThisMonth: monthAtt.count ?? 0,
    pendingLeaves: pending.count ?? 0,
    latestPayslip: payslip.data,
  }
}
