import { getMyLeaves } from '@/app/actions/leaves'

export default async function Page() {
  const data = await getMyLeaves()
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
