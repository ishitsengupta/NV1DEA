import { getMyLeaves } from '@/app/actions/leaves'
import ApplyLeave from '@/components/forms/ApplyLeave'
import { LEAVE_TYPE_LABELS } from '@/lib/constants'
import { Badge, PageHeader, Panel, Table, fdate } from '@/components/ui/bits'

export default async function Page() {
  const rows = await getMyLeaves()
  return (
    <>
      <PageHeader title="Leaves" />
      <Panel title="New request" className="mb-6"><ApplyLeave /></Panel>
      <Table cols={['Type', 'Dates', 'Reason', 'Status']} empty="No leave requests yet">
        {rows.map((l: any) => (
          <tr key={l.id}>
            <td>{LEAVE_TYPE_LABELS[l.type as keyof typeof LEAVE_TYPE_LABELS]}</td>
            <td className="whitespace-nowrap">{fdate(l.start_date)} to {fdate(l.end_date)}</td>
            <td className="max-w-56 truncate text-muted-foreground">{l.reason ?? '-'}</td>
            <td><Badge>{l.status}</Badge></td>
          </tr>
        ))}
      </Table>
    </>
  )
}
