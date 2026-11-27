'use server'
import { connection } from "next/server";
import { revalidatePath } from 'next/cache'
import { requireRole } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'
import { departmentSchema, idSchema, type DepartmentInput } from '@/lib/validations/employee'
import { ok, fail } from '@/lib/result'
import type { ActionResult } from '@/types'

// returns each department with its headcount: dept.profiles[0].count
export async function listDepartments() {
  await connection();
  const { supabase } = await requireRole(['admin', 'hr'])
  const { data, error } = await supabase
    .from('departments').select('*, profiles(count)').order('name')
  if (error) throw new Error(error.message)
  return data
}

export async function addDepartment(input: DepartmentInput): Promise<ActionResult> {
  await connection();
  await requireRole(['admin'])
  const parsed = departmentSchema.safeParse(input)
  if (!parsed.success) return fail(parsed.error.issues[0].message)

  const { error } = await createAdminClient().from('departments').insert(parsed.data)
  if (error) return fail(error.code === '23505' ? 'Department already exists' : error.message)

  revalidatePath('/admin/departments')
  return ok()
}

export async function deleteDepartment(id: string): Promise<ActionResult> {
  await connection();
  await requireRole(['admin'])
  if (!idSchema.safeParse(id).success) return fail('Invalid id')

  // employees in it just become "no department" (on delete set null)
  const { error } = await createAdminClient().from('departments').delete().eq('id', id)
  if (error) return fail(error.message)

  revalidatePath('/admin/departments')
  return ok()
}
