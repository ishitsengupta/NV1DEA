'use server'
import { redirect } from 'next/navigation'
import { connection } from "next/server"
import { createClient } from '@/lib/supabase/server'
import { loginSchema, type LoginInput } from '@/lib/validations/auth'
import { fail } from '@/lib/result'
import type { ActionResult } from '@/types'

export async function login(input: LoginInput): Promise<ActionResult> {
  await connection();
  const parsed = loginSchema.safeParse(input)
  if (!parsed.success) return fail(parsed.error.issues[0].message)

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword(parsed.data)
  if (error) return fail('Wrong email or password')

  redirect('/') // proxy.ts sends them to their own dashboard
}

export async function logout() {
  await connection();
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
