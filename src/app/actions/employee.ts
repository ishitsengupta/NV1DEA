'use server'
import { connection } from "next/server"
import { revalidatePath } from 'next/cache'
import { requireRole, getCurrentProfile } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'
import {
  createEmployeeSchema, updateEmployeeSchema, updateMyProfileSchema, idSchema,
  type CreateEmployeeInput, type UpdateEmployeeInput, type UpdateMyProfileInput,
} from '@/lib/validations/employee'
import { ok, fail } from '@/lib/result'
import type { ActionResult } from '@/types'

const refresh = () => {
  revalidatePath('/admin/employees')
  revalidatePath('/admin')
  revalidatePath('/hr')
}

/* ---------- reads (RLS protects these too) ---------- */

export async function listEmployees() {
  await connection();
  const { supabase } = await requireRole(['admin', 'hr'])
  const { data, error } = await supabase
    .from('profiles').select('*, departments(name)')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data
}

export async function getEmployee(id: string) {
  await connection();
  const { supabase } = await requireRole(['admin', 'hr'])
  if (!idSchema.safeParse(id).success) throw new Error('Invalid id')
  const { data, error } = await supabase
    .from('profiles').select('*, departments(name)').eq('id', id).single()
  if (error) throw new Error(error.message)
  return data
}

export async function getMyProfile() {
  await connection();
  const { supabase, user } = await requireRole(['admin', 'hr', 'employee'])
  const { data, error } = await supabase
    .from('profiles').select('*, departments(name)').eq('id', user.id).single()
  if (error) throw new Error(error.message)
  return data
}

/* ---------- writes (admin only, service role after the role check) ---------- */

export async function createEmployee(input: CreateEmployeeInput): Promise<ActionResult> {
  await connection();
  await requireRole(['admin'])
  const parsed = createEmployeeSchema.safeParse(input)
  if (!parsed.success) return fail(parsed.error.issues[0].message)
  const v = parsed.data

  const admin = createAdminClient()
  const { data, error } = await admin.auth.admin.createUser({
    email: v.email,
    password: v.password,
    email_confirm: true,
    user_metadata: { full_name: v.full_name },
  })
  if (error || !data.user) return fail(error?.message ?? 'Could not create user')

  // the DB trigger already made the profile row, just fill it in
  const { error: upErr } = await admin.from('profiles').update({
    role: v.role,
    department_id: v.department_id ?? null,
    position: v.position || null,
    phone: v.phone || null,
    salary: v.salary,
  }).eq('id', data.user.id)

  if (upErr) {
    await admin.auth.admin.deleteUser(data.user.id) // rollback so no half-made user
    return fail(upErr.message)
  }

  refresh()
  return ok()
}

export async function updateEmployee(id: string, input: UpdateEmployeeInput): Promise<ActionResult> {
  await connection();
  const { user } = await requireRole(['admin'])
  if (!idSchema.safeParse(id).success) return fail('Invalid id')
  const parsed = updateEmployeeSchema.safeParse(input)
  if (!parsed.success) return fail(parsed.error.issues[0].message)
  const v = parsed.data

  if (id === user.id && v.role !== 'admin') return fail('You cannot remove your own admin role')

  const { error } = await createAdminClient().from('profiles').update({
    full_name: v.full_name,
    role: v.role,
    department_id: v.department_id ?? null,
    position: v.position || null,
    phone: v.phone || null,
    salary: v.salary,
  }).eq('id', id)
  if (error) return fail(error.message)

  refresh()
  revalidatePath(`/admin/employees/${id}`)
  return ok()
}

export async function setEmployeeActive(id: string, is_active: boolean): Promise<ActionResult> {
  await connection();
  const { user } = await requireRole(['admin'])
  if (!idSchema.safeParse(id).success) return fail('Invalid id')
  if (id === user.id) return fail('You cannot deactivate yourself')

  const admin = createAdminClient()
  // deactivated people also get banned from logging in
  const { error: banErr } = await admin.auth.admin.updateUserById(id, {
    ban_duration: is_active ? 'none' : '876000h',
  })
  if (banErr) return fail(banErr.message)

  const { error } = await admin.from('profiles').update({ is_active }).eq('id', id)
  if (error) return fail(error.message)

  refresh()
  return ok()
}

export async function deleteEmployee(id: string): Promise<ActionResult> {
  await connection();
  const { user } = await requireRole(['admin'])
  if (!idSchema.safeParse(id).success) return fail('Invalid id')
  if (id === user.id) return fail('You cannot delete yourself')

  // deleting the auth user cascades to profile, attendance, leaves, payroll
  const { error } = await createAdminClient().auth.admin.deleteUser(id)
  if (error) return fail(error.message)

  refresh()
  return ok()
}

// employees can only touch name + phone, never role/salary
export async function updateMyProfile(input: UpdateMyProfileInput): Promise<ActionResult> {
  await connection();
  const ctx = await getCurrentProfile()
  if (!ctx) return fail('Not logged in')
  const parsed = updateMyProfileSchema.safeParse(input)
  if (!parsed.success) return fail(parsed.error.issues[0].message)

  const { error } = await createAdminClient().from('profiles').update({
    full_name: parsed.data.full_name,
    phone: parsed.data.phone || null,
  }).eq('id', ctx.user.id)
  if (error) return fail(error.message)

  revalidatePath('/employee/profile')
  return ok()
}
