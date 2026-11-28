'use client'
import { reviewLeave } from '@/app/actions/leaves'
import { Button } from '@/components/ui/button'
import { run } from './run'

export default function ReviewButtons({ id }: { id: string }) {
  return (
    <div className="flex justify-end gap-2">
      <Button size="sm" variant="outline" onClick={() => run(reviewLeave(id, 'approved'), 'Approved')}>Approve</Button>
      <Button size="sm" variant="ghost" onClick={() => run(reviewLeave(id, 'rejected'), 'Rejected')}>Reject</Button>
    </div>
  )
}
