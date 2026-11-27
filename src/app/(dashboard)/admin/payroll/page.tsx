
import { connection } from 'next/server'
import { getPayroll } from '@/app/actions/payroll'
import { todayISO } from '@/lib/date'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>
}) {
  await connection()

  const { month } = await searchParams

  const today = todayISO(new Date())
  const currentMonth = today.slice(0, 7)

  const data = await getPayroll(month ?? currentMonth)

  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
