import { Suspense } from 'react'
import { connection } from 'next/server'
import Link from 'next/link'
import { getMyDashboard } from '@/app/actions/dashboard'
import { todayISO } from '@/lib/date'
import { DashboardSkeleton } from '@/components/ui/Skeleton'
import CheckButtons from '@/components/forms/CheckButtons'
import { Panel, Stat, PageHeader, inr, fmonth, ftime } from '@/components/ui/bits'

export default function Page() {
  return <Suspense fallback={<DashboardSkeleton />}><Content /></Suspense>
}

async function Content() {
  await connection()
  const d = await getMyDashboard(todayISO(new Date()))
  const t = d.today
  return (
    <>
      <PageHeader title="Today" />
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Attendance</p>
          <p className="mt-1 text-lg font-medium">
            {!t ? 'Not checked in yet' : t.check_out ? `${ftime(t.check_in)} to ${ftime(t.check_out)}` : `Checked in at ${ftime(t.check_in)}`}
          </p>
        </div>
        <CheckButtons checkedIn={!!t && !t.check_out} done={!!t?.check_out} />
      </Panel>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Stat label="Days present this month" value={d.daysPresentThisMonth} />
        <Stat label="Pending leave requests" value={d.pendingLeaves} />
        <Stat label="Latest payslip" value={d.latestPayslip ? inr(d.latestPayslip.net_pay) : '-'} sub={d.latestPayslip ? fmonth(d.latestPayslip.month) : 'None yet'} />
      </div>
      <p className="mt-6 text-sm text-muted-foreground">Need time off? <Link href="/employee/leaves" className="text-foreground underline underline-offset-4">Request leave</Link></p>
    </>
  )
}
