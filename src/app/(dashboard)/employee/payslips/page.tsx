import { getMyPayslips } from '@/app/actions/payroll'
import { Badge, PageHeader, Table, fmonth, inr } from '@/components/ui/bits'

export default async function Page() {
  const rows = await getMyPayslips()
  return (
    <>
      <PageHeader title="Payslips" />
      <Table cols={['Month', 'Base', 'Bonus', 'Deductions', 'Net pay', 'Status']} empty="No payslips yet">
        {rows.map((p: any) => (
          <tr key={p.id}>
            <td className="font-medium">{fmonth(p.month)}</td>
            <td className="tabular-nums">{inr(p.base_salary)}</td>
            <td className="tabular-nums">{inr(p.bonus)}</td>
            <td className="tabular-nums">{inr(p.deductions)}</td>
            <td className="font-medium tabular-nums">{inr(p.net_pay)}</td>
            <td><Badge>{p.status}</Badge></td>
          </tr>
        ))}
      </Table>
    </>
  )
}
