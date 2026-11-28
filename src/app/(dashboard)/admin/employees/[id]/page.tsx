import Link from 'next/link'
import { getEmployee } from '@/app/actions/employee'
import { listDepartments } from '@/app/actions/departments'
import EmployeeForm from '@/components/forms/EmployeeForm'
import { Badge, PageHeader } from '@/components/ui/bits'
import type { Profile } from '@/types'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [employee, departments] = await Promise.all([getEmployee(id), listDepartments()])
  const e = employee as Profile
  return (
    <div className="max-w-2xl">
      <Link href="/admin/employees" className="mb-4 inline-block text-sm text-muted-foreground hover:text-foreground">Back to employees</Link>
      <PageHeader title={e.full_name} hint={e.email} action={<Badge>{e.is_active ? 'active' : 'inactive'}</Badge>} />
      <EmployeeForm departments={departments} employee={e} />
    </div>
  )
}
