import { getAllAttendance } from '@/app/actions/attendance'
import { todayISO } from '@/lib/date'
import { Button } from '@/components/ui/button'
import { PageHeader, Table, hours, ftime, inputCls } from '@/components/ui/bits'

export default async function AttendanceView({ date, base }: { date?: string; base: string }) {
  const day = date || todayISO(new Date())
  const rows = await getAllAttendance(day)
  return (
    <>
      <PageHeader title="Attendance" action={
        <form action={base} className="flex gap-2">
          <input type="date" name="date" defaultValue={day} className={inputCls + ' w-40'} />
          <Button type="submit" variant="outline">View</Button>
        </form>
      } />
      <Table cols={['Employee', 'Check in', 'Check out', 'Hours']} empty="No check-ins on this day">
        {rows.map((a: any) => (
          <tr key={a.id}>
            <td><p className="font-medium">{a.profiles?.full_name}</p><p className="text-xs text-muted-foreground">{a.profiles?.departments?.name ?? 'No department'}</p></td>
            <td className="tabular-nums">{ftime(a.check_in)}</td>
            <td className="tabular-nums">{a.check_out ? ftime(a.check_out) : '-'}</td>
            <td className="tabular-nums">{hours(a.check_in, a.check_out)}</td>
          </tr>
        ))}
      </Table>
    </>
  )
}
