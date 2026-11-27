import { getMyProfile } from '@/app/actions/employee'

export default async function Page() {
  const data = await getMyProfile()
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
