import { getMyAttendance, getTodayAttendance } from '@/app/actions/attendance'

export default async function Page() {
  const data = { today: await getTodayAttendance(), history: await getMyAttendance() }
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
