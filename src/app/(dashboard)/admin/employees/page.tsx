import { listEmployees } from '@/app/actions/employee'

export default async function Page() {
  const data = await listEmployees()
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
