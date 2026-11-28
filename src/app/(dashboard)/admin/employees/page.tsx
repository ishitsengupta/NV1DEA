import Link from 'next/link'
import { listEmployees } from '@/app/actions/employee'
import { buttonVariants } from '@/components/ui/button'
import { Badge, PageHeader, Table } from '@/components/ui/bits'
import { ROLE_LABELS } from '@/lib/constants'
import type { Profile } from '@/types'

export default async function Page() {
  const rows = (await listEmployees()) as Profile[]
  return (
    <>
      <PageHeader title="Employees" hint={`${rows.length} people`} action={<Link href="/admin/employees/new" className={buttonVariants({ size: 'lg' })}>Add employee</Link>} />
      <Table cols={['Name', 'Department', 'Role', 'Status']} empty="No employees yet">
        {rows.map((e) => (
          <tr key={e.id} className="hover:bg-muted/40">
            <td><Link href={`/admin/employees/${e.id}`} className="block"><p className="font-medium">{e.full_name}</p><p className="text-xs text-muted-foreground">{e.position ?? e.email}</p></Link></td>
            <td className="text-muted-foreground">{e.departments?.name ?? '-'}</td>
            <td>{ROLE_LABELS[e.role]}</td>
            <td><Badge>{e.is_active ? 'active' : 'inactive'}</Badge></td>
          </tr>
        ))}
      </Table>
    </>
  )
}
