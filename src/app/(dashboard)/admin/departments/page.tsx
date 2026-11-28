import { listDepartments } from '@/app/actions/departments'
import { AddDepartment, DeleteDepartment } from '@/components/forms/Departments'
import { PageHeader, Table } from '@/components/ui/bits'

export default async function Page() {
  const rows = await listDepartments()
  return (
    <>
      <PageHeader title="Departments" action={<AddDepartment />} />
      <Table cols={['Name', 'People', '']} empty="No departments yet">
        {rows.map((d: any) => (
          <tr key={d.id}>
            <td className="font-medium">{d.name}</td>
            <td className="tabular-nums text-muted-foreground">{d.profiles?.[0]?.count ?? 0}</td>
            <td className="text-right"><DeleteDepartment id={d.id} /></td>
          </tr>
        ))}
      </Table>
    </>
  )
}
