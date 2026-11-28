import { connection } from 'next/server'
import { getStaffDashboard } from '@/app/actions/dashboard'
import { todayISO } from '@/lib/date'
import { Panel, Stat, PageHeader, inr } from '@/components/ui/bits'
import AttendanceChart from '@/components/charts/AttendanceChart'

export default async function StaffDashboard({ title }: { title: string }) {
  await connection()
  const d = await getStaffDashboard(todayISO(new Date()))
  const max = Math.max(1, ...d.headcountByDept.map((x) => x.value))
  return (
    <>
      <PageHeader title={title} hint="Where things stand today." />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Active employees" value={d.totalEmployees} />
        <Stat label="Present today" value={d.presentToday} sub={`of ${d.totalEmployees}`} />
        <Stat label="Pending leaves" value={d.pendingLeaves} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Panel title="Attendance, last 7 days" className="lg:col-span-3"><AttendanceChart data={d.attendanceLast7Days} /></Panel>
        <Panel title="Headcount by department" className="lg:col-span-2">
          <ul className="space-y-3 text-sm">
            {d.headcountByDept.map((x) => (
              <li key={x.name}>
                <div className="mb-1 flex justify-between"><span>{x.name}</span><span className="tabular-nums text-muted-foreground">{x.value}</span></div>
                <div className="h-1 rounded-full bg-muted"><div className="h-1 rounded-full bg-primary" style={{ width: `${(x.value / max) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      {d.payrollThisMonth && (
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Stat label="Payroll this month" value={inr(d.payrollThisMonth.total)} />
          <Stat label="Paid" value={inr(d.payrollThisMonth.paid)} />
          <Stat label="Pending" value={inr(d.payrollThisMonth.pending)} />
        </div>
      )}
    </>
  )
}
