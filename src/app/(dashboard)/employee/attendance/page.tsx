import { getMyAttendance, getTodayAttendance } from '@/app/actions/attendance'
import CheckButtons from '@/components/forms/CheckButtons'
import { PageHeader, Panel, Table, fdate, ftime, hours } from '@/components/ui/bits'

export default async function Page() {
  const [t, rows] = await Promise.all([getTodayAttendance(), getMyAttendance()])
  return (
    <>
      <PageHeader title="Attendance" action={<CheckButtons checkedIn={!!t && !t.check_out} done={!!t?.check_out} />} />
      <Panel title="Last 31 days" className="p-0 [&>h2]:px-5 [&>h2]:pt-5">
        <Table cols={['Date', 'In', 'Out', 'Hours']} empty="No attendance yet">
          {rows.map((a: any) => (
            <tr key={a.id}>
              <td>{fdate(a.date)}</td>
              <td className="tabular-nums">{ftime(a.check_in)}</td>
              <td className="tabular-nums">{a.check_out ? ftime(a.check_out) : '-'}</td>
              <td className="tabular-nums">{hours(a.check_in, a.check_out)}</td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  )
}
