import { Suspense } from 'react'
import { DashboardSkeleton } from '@/components/ui/Skeleton'
import StaffDashboard from '@/components/views/StaffDashboard'

export default function Page() {
  return <Suspense fallback={<DashboardSkeleton />}><StaffDashboard title="Overview" /></Suspense>
}
