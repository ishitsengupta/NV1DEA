import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { Role } from '@/lib/constants'

export type { Role }

export async function getCurrentProfile() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const { data: profile } = await supabase
    .from('profiles').select('*').eq('id', user.id).single()
  return profile ? { supabase, user, profile } : null
}

// first line of every server action / protected server component
export async function requireRole(allowed: Role[]) {
  const ctx = await getCurrentProfile()
  if (!ctx) redirect('/login')
  if (!ctx.profile.is_active) redirect('/login')
  if (!allowed.includes(ctx.profile.role as Role)) throw new Error('Forbidden')
  return ctx
}
