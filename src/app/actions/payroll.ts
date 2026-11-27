'use server'
import { revalidatePath } from 'next/cache'
import { connection } from "next/server"
import { requireRole } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'
import { monthSchema, payrollAdjustSchema, type PayrollAdjustInput } from '@/lib/validations/payroll'
import { idSchema } from '@/lib/validations/employee'
import { ok, fail } from '@/lib/result'
import type { ActionResult } from '@/types'

const refresh = () => {
  revalidatePath('/admin/payroll')
  revalidatePath('/employee/payslips')
}

// month = "2026-11". One row per active employee, safe to run twice
export async function generatePayroll(month: string): Promise<ActionResult> {
  await connection(); 
  await requireRole(['admin'])
  if (!monthSchema.safeParse(month).success) return fail('Invalid month')

  const admin = createAdminClient()
  const { data: staff, error } = await admin
    .from('profiles').select('id, salary').eq('is_active', true)
  if (error) return fail(error.message)

  const rows = staff.map((s) => ({
    employee_id: s.id,
    month: `${month}-01`,
    base_salary: s.salary,
  }))
  // ignoreDuplicates: re-running never overwrites bonuses/deductions already entered
  const { error: insErr } = await admin.from('payroll')
    .upsert(rows, { onConflict: 'employee_id,month', ignoreDuplicates: true })
  if (insErr) return fail(insErr.message)

  refresh()
  return ok()
}

// only editable while still pending
export async function updatePayroll(id: string, input: PayrollAdjustInput): Promise<ActionResult> {
  await connection();
  await requireRole(['admin'])
  if (!idSchema.safeParse(id).success) return fail('Invalid id')
  const parsed = payrollAdjustSchema.safeParse(input)
  if (!parsed.success) return fail(parsed.error.issues[0].message)

  const { data, error } = await createAdminClient().from('payroll')
    .update(parsed.data).eq('id', id).eq('status', 'pending').select('id')
  if (error) return fail(error.message)
  if (!data.length) return fail('Payslip not found or already paid')

  refresh()
  return ok()
}

export async function markPaid(id: string): Promise<ActionResult> {
  await connection();
  await requireRole(['admin'])
  if (!idSchema.safeParse(id).success) return fail('Invalid id')

  const { error } = await createAdminClient().from('payroll')
    .update({ status: 'paid' }).eq('id', id)
  if (error) return fail(error.message)

  refresh()
  return ok()
}

export async function getPayroll(month: string) {
  await connection();
  const { supabase } = await requireRole(['admin'])
  if (!monthSchema.safeParse(month).success) throw new Error('Invalid month')
  const { data, error } = await supabase.from('payroll')
    .select('*, profiles(full_name, departments(name))')
    .eq('month', `${month}-01`).order('created_at')
  if (error) throw new Error(error.message)
  return data
}

export async function getMyPayslips() {
  await connection();
  const { supabase, user } = await requireRole(['admin', 'hr', 'employee'])
  const { data, error } = await supabase.from('payroll').select('*')
    .eq('employee_id', user.id).order('month', { ascending: false })
  if (error) throw new Error(error.message)
  return data
}
