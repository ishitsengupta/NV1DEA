import { toast } from 'sonner'
import type { ActionResult } from '@/types'

export async function run(p: Promise<ActionResult>, msg: string) {
  const r = await p
  if (r.success) toast.success(msg)
  else toast.error(r.error)
  return r.success
}
