import { Suspense } from 'react'
import { connection } from 'next/server'
import { getStaffDashboard } from '@/app/actions/dashboard'
import { todayISO } from '@/lib/date'

export default function Page() {
  return (
    <Suspense fallback={<div>Loading dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  )
}

async function DashboardContent() {
  await connection()

  const today = todayISO(new Date())
  const data = await getStaffDashboard(today)

  return <pre className="text-xs">
    {JSON.stringify(data, null, 2)}
  </pre>
}