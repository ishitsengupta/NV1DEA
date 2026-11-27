'use server'
import { revalidatePath } from 'next/cache'
import { connection } from "next/server"
import { requireRole } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'
import { leaveSchema, leaveReviewSchema, leaveFilterSchema, type LeaveInput } from '@/lib/validations/leave'
import { idSchema } from '@/lib/validations/employee'
import { ok, fail } from '@/lib/result'
import type { ActionResult, LeaveStatus } from '@/types'

const ALL = ['admin', 'hr', 'employee'] as const

const refresh = () => {
  revalidatePath('/employee/leaves')
  revalidatePath('/employee')
  revalidatePath('/hr/leaves')
  revalidatePath('/admin/leaves')
}

export async function applyLeave(input: LeaveInput): Promise<ActionResult> {
  await connection();
  const { user } = await requireRole([...ALL])
  const parsed = leaveSchema.safeParse(input)
  if (!parsed.success) return fail(parsed.error.issues[0].message)
  const v = parsed.data

  const admin = createAdminClient()

  // no stacking leaves on the same days
  const { data: clash } = await admin.from('leaves').select('id')
    .eq('employee_id', user.id).neq('status', 'rejected')
    .lte('start_date', v.end_date).gte('end_date', v.start_date).limit(1)
  if (clash?.length) return fail('You already have a leave request in that date range')

  const { error } = await admin.from('leaves').insert({
    employee_id: user.id,
    type: v.type,
    start_date: v.start_date,
    end_date: v.end_date,
    reason: v.reason || null,
  })
  if (error) return fail(error.message)

  refresh()
  return ok()
}

export async function getMyLeaves() {
  await connection();
  const { supabase, user } = await requireRole([...ALL])
  const { data, error } = await supabase.from('leaves').select('*')
    .eq('employee_id', user.id).order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data
}

export async function getAllLeaves(status?: LeaveStatus) {
  await connection();
  const { supabase } = await requireRole(['admin', 'hr'])
  let q = supabase.from('leaves')
    .select('*, profiles!leaves_employee_id_fkey(full_name, departments(name))')
    .order('created_at', { ascending: false })
  if (leaveFilterSchema.safeParse(status).success && status) q = q.eq('status', status)
  const { data, error } = await q
  if (error) throw new Error(error.message)
  return data
}

export async function reviewLeave(id: string, status: 'approved' | 'rejected'): Promise<ActionResult> {
  await connection();
  const { user } = await requireRole(['admin', 'hr'])
  if (!idSchema.safeParse(id).success) return fail('Invalid id')
  if (!leaveReviewSchema.safeParse(status).success) return fail('Invalid status')

  const { data, error } = await createAdminClient().from('leaves')
    .update({ status, reviewed_by: user.id })
    .eq('id', id).eq('status', 'pending').neq('employee_id', user.id) // can't approve own leave
    .select('id')
  if (error) return fail(error.message)
  if (!data.length) return fail('Already reviewed, not found, or it is your own request')

  refresh()
  return ok()
}
