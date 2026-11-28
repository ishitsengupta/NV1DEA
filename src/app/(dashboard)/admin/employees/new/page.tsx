import Link from 'next/link'
import { listDepartments } from '@/app/actions/departments'
import EmployeeForm from '@/components/forms/EmployeeForm'
import { PageHeader } from '@/components/ui/bits'

export default async function Page() {
  const departments = await listDepartments()
  return (
    <div className="max-w-2xl">
      <Link href="/admin/employees" className="mb-4 inline-block text-sm text-muted-foreground hover:text-foreground">Back to employees</Link>
      <PageHeader title="Add employee" />
      <EmployeeForm departments={departments} />
    </div>
  )
}
