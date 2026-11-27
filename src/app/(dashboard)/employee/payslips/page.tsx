import { getMyPayslips } from '@/app/actions/payroll'

export default async function Page() {
  const data = await getMyPayslips()
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
