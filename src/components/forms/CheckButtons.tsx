'use client'
import { useState } from 'react'
import { checkIn, checkOut } from '@/app/actions/attendance'
import { Button } from '@/components/ui/button'
import { run } from './run'

export default function CheckButtons({ checkedIn, done }: { checkedIn: boolean; done: boolean }) {
  const [busy, setBusy] = useState(false)
  async function go() {
    setBusy(true)
    await (checkedIn ? run(checkOut(), 'Checked out') : run(checkIn(), 'Checked in'))
    setBusy(false)
  }
  if (done) return <p className="text-sm text-muted-foreground">All done for today</p>
  return <Button size="lg" disabled={busy} onClick={go}>{checkedIn ? 'Check out' : 'Check in'}</Button>
}
