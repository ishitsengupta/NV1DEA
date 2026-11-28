import { cn } from '@/lib/utils'

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn('animate-pulse rounded-md bg-muted', className)} />
}

function Head({ action }: { action?: boolean }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-3">
      <div className="space-y-2"><Skeleton className="h-6 w-40" /><Skeleton className="h-4 w-56" /></div>
      {action && <Skeleton className="h-9 w-32" />}
    </div>
  )
}

export function TableSkeleton({ cols = 4, rows = 6, action = false }: { cols?: number; rows?: number; action?: boolean }) {
  return (
    <div role="status" aria-label="Loading">
      <Head action={action} />
      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="flex gap-6 border-b px-4 py-3">
          {Array.from({ length: cols }, (_, i) => <Skeleton key={i} className="h-3 flex-1" />)}
        </div>
        {Array.from({ length: rows }, (_, r) => (
          <div key={r} className="flex gap-6 border-b px-4 py-4 last:border-b-0">
            {Array.from({ length: cols }, (_, i) => <Skeleton key={i} className={i === 0 ? 'h-4 flex-1' : 'h-4 flex-1 opacity-60'} />)}
          </div>
        ))}
      </div>
    </div>
  )
}

export function DashboardSkeleton({ stats = 3 }: { stats?: number }) {
  return (
    <div role="status" aria-label="Loading">
      <Head />
      <div className={`grid gap-4 ${stats === 3 ? 'sm:grid-cols-3' : ''}`}>
        {Array.from({ length: stats }, (_, i) => (
          <div key={i} className="space-y-3 rounded-lg border bg-card p-5"><Skeleton className="h-4 w-24" /><Skeleton className="h-8 w-20" /></div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <div className="rounded-lg border bg-card p-5 lg:col-span-3"><Skeleton className="mb-4 h-4 w-40" /><Skeleton className="h-52 w-full" /></div>
        <div className="space-y-4 rounded-lg border bg-card p-5 lg:col-span-2">
          <Skeleton className="h-4 w-40" />
          {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-5 w-full" />)}
        </div>
      </div>
    </div>
  )
}

export function FormSkeleton({ fields = 6 }: { fields?: number }) {
  return (
    <div role="status" aria-label="Loading" className="max-w-2xl">
      <Head />
      <div className="grid gap-4 rounded-lg border bg-card p-6 sm:grid-cols-2">
        {Array.from({ length: fields }, (_, i) => (
          <div key={i} className="space-y-2"><Skeleton className="h-4 w-24" /><Skeleton className="h-9 w-full" /></div>
        ))}
        <Skeleton className="h-9 w-32" />
      </div>
    </div>
  )
}
