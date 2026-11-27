import { getEmployee } from '@/app/actions/employee'
import { listDepartments } from '@/app/actions/departments'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = { employee: await getEmployee(id), departments: await listDepartments() }
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
}
