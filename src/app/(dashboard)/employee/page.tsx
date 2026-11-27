import { getMyDashboard } from '@/app/actions/dashboard'

export default async function Page() {
  const data = await getMyDashboard()
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
