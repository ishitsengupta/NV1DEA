import AttendanceView from '@/components/views/AttendanceView'

export default async function Page({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  const { date } = await searchParams
  return <AttendanceView base="/admin/attendance" date={date} />
}
