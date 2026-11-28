import Link from 'next/link'
import { getAllLeaves } from '@/app/actions/leaves'
import { LEAVE_STATUSES, LEAVE_TYPE_LABELS, type LeaveStatus } from '@/lib/constants'
import { Badge, PageHeader, Table, fdate } from '@/components/ui/bits'
import ReviewButtons from '@/components/forms/ReviewButtons'
import { cn } from '@/lib/utils'

export default async function LeavesView({ base, status }: { base: string; status?: string }) {
  const s = LEAVE_STATUSES.includes(status as LeaveStatus) ? (status as LeaveStatus) : undefined
  const rows = await getAllLeaves(s)
  const tabs = [{ k: undefined, l: 'All' }, ...LEAVE_STATUSES.map((k) => ({ k, l: k[0].toUpperCase() + k.slice(1) }))]
  return (
    <>
      <PageHeader title="Leave requests" />
      <div className="mb-4 flex gap-1 text-sm">
        {tabs.map((t) => (
          <Link key={t.l} href={t.k ? `${base}?status=${t.k}` : base}
            className={cn('rounded-md px-3 py-1.5', s === t.k ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted')}>
            {t.l}
          </Link>
        ))}
      </div>
      <Table cols={['Employee', 'Type', 'Dates', 'Reason', 'Status', '']} empty="No leave requests">
        {rows.map((l: any) => (
          <tr key={l.id}>
            <td><p className="font-medium">{l.profiles?.full_name}</p><p className="text-xs text-muted-foreground">{l.profiles?.departments?.name ?? 'No department'}</p></td>
            <td>{LEAVE_TYPE_LABELS[l.type as keyof typeof LEAVE_TYPE_LABELS]}</td>
            <td className="whitespace-nowrap">{fdate(l.start_date)} to {fdate(l.end_date)}</td>
            <td className="max-w-48 truncate text-muted-foreground">{l.reason ?? '-'}</td>
            <td><Badge>{l.status}</Badge></td>
            <td>{l.status === 'pending' && <ReviewButtons id={l.id} />}</td>
          </tr>
        ))}
      </Table>
    </>
  )
}
