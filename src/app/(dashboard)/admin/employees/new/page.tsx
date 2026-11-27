import { listDepartments } from '@/app/actions/departments'

export default async function Page() {
  const data = await listDepartments() // fill your department <select> with this
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
