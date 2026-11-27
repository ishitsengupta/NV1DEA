
'use server'

import { revalidatePath } from 'next/cache'
import { requireRole } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'
import { todayISO } from '@/lib/date'
import { attendanceDateSchema } from '@/lib/validations/attendance'
import { ok, fail } from '@/lib/result'
import type { ActionResult } from '@/types'

const ALL = ['admin', 'hr', 'employee'] as const

// Check in
export async function checkIn(): Promise<ActionResult> {
  const { user } = await requireRole([...ALL])

  const { error } = await createAdminClient()
    .from('attendance')
    .insert({ employee_id: user.id })

  if (error) return fail(error.code === '23505' ? 'Already checked in today' : error.message)

  revalidatePath('/employee')
  revalidatePath('/employee/attendance')
  return ok()
}

// Check out
export async function checkOut(): Promise<ActionResult> {
  const { user } = await requireRole([...ALL])
  const today = todayISO(new Date())

  const { data, error } = await createAdminClient()
    .from('attendance')
    .update({ check_out: new Date().toISOString() })
    .eq('employee_id', user.id)
    .eq('date', today)
    .is('check_out', null)
    .select('id')

  if (error) return fail(error.message)
  if (!data.length) return fail('No open check-in for today')

  revalidatePath('/employee')
  revalidatePath('/employee/attendance')
  return ok()
}

// Today's attendance
export async function getTodayAttendance() {
  const { supabase, user } = await requireRole([...ALL])
  const today = todayISO(new Date())

  const { data, error } = await supabase
    .from('attendance')
    .select('*')
    .eq('employee_id', user.id)
    .eq('date', today)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data
}

// Attendance history
export async function getMyAttendance(limit = 31) {
  const { supabase, user } = await requireRole([...ALL])

  const { data, error } = await supabase
    .from('attendance')
    .select('*')
    .eq('employee_id', user.id)
    .order('date', { ascending: false })
    .limit(limit)

  if (error) throw new Error(error.message)
  return data
}

// All employees' attendance
export async function getAllAttendance(date?: string) {
  const { supabase } = await requireRole(['admin', 'hr'])

  const today = todayISO(new Date())
  const day = date && attendanceDateSchema.safeParse(date).success
    ? date
    : today

  const { data, error } = await supabase
    .from('attendance')
    .select('*, profiles(full_name, departments(name))')
    .eq('date', day)
    .order('check_in')

  if (error) throw new Error(error.message)
  return data
}
