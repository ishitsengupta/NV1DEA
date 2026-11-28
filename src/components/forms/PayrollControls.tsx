'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { generatePayroll, markPaid, updatePayroll } from '@/app/actions/payroll'
import { Button } from '@/components/ui/button'
import { inputCls } from '@/components/ui/bits'
import { run } from './run'

export function MonthBar({ month }: { month: string }) {
  const router = useRouter()
  return (
    <div className="flex gap-2">
      <input type="month" value={month} onChange={(e) => e.target.value && router.push(`/admin/payroll?month=${e.target.value}`)} className={inputCls + ' w-40'} />
      <Button variant="outline" onClick={() => run(generatePayroll(month), 'Payroll generated')}>Generate</Button>
    </div>
  )
}

export function PayrollRow({ id, bonus, deductions, paid }: { id: string; bonus: number; deductions: number; paid: boolean }) {
  const [b, setB] = useState(String(bonus))
  const [d, setD] = useState(String(deductions))
  if (paid) return null
  return (
    <div className="flex items-center justify-end gap-2">
      <input type="number" aria-label="Bonus" placeholder="Bonus" value={b} onChange={(e) => setB(e.target.value)} className={inputCls + ' w-24'} />
      <input type="number" aria-label="Deductions" placeholder="Deduct" value={d} onChange={(e) => setD(e.target.value)} className={inputCls + ' w-24'} />
      <Button size="sm" variant="outline" onClick={() => run(updatePayroll(id, { bonus: Number(b) || 0, deductions: Number(d) || 0 }), 'Updated')}>Save</Button>
      <Button size="sm" onClick={() => run(markPaid(id), 'Marked paid')}>Pay</Button>
    </div>
  )
}
