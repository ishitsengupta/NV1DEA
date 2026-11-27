import { getAllAttendance } from '@/app/actions/attendance'

export default async function Page({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  const { date } = await searchParams // /admin/attendance?date=2026-11-27
  const data = await getAllAttendance(date)
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
