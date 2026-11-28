import { connection } from 'next/server'
import { getPayroll } from '@/app/actions/payroll'
import { todayISO } from '@/lib/date'
import { MonthBar, PayrollRow } from '@/components/forms/PayrollControls'
import { Badge, PageHeader, Table, inr } from '@/components/ui/bits'

export default async function Page({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  await connection()
  const { month } = await searchParams
  const m = month ?? todayISO(new Date()).slice(0, 7)
  const rows = await getPayroll(m)
  return (
    <>
      <PageHeader title="Payroll" hint="Generate a month, tweak bonus and deductions, then mark paid." action={<MonthBar month={m} />} />
      <Table cols={['Employee', 'Base', 'Bonus', 'Deductions', 'Net', 'Status', '']} empty="Nothing generated for this month yet">
        {rows.map((p: any) => (
          <tr key={p.id}>
            <td><p className="font-medium">{p.profiles?.full_name}</p><p className="text-xs text-muted-foreground">{p.profiles?.departments?.name ?? 'No department'}</p></td>
            <td className="tabular-nums">{inr(p.base_salary)}</td>
            <td className="tabular-nums">{inr(p.bonus)}</td>
            <td className="tabular-nums">{inr(p.deductions)}</td>
            <td className="font-medium tabular-nums">{inr(p.net_pay)}</td>
            <td><Badge>{p.status}</Badge></td>
            <td><PayrollRow key={`${p.id}-${p.bonus}-${p.deductions}`} id={p.id} bonus={Number(p.bonus)} deductions={Number(p.deductions)} paid={p.status === 'paid'} /></td>
          </tr>
        ))}
      </Table>
    </>
  )
}
