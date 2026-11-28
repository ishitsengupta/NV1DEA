import { parseISO, format } from 'date-fns'
import { cn } from '@/lib/utils'
import { TIMEZONE } from '@/lib/constants'

export const inputCls =
  'h-9 w-full rounded-md border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/40 focus:ring-2 focus:ring-ring/30'

export const inr = (n: number | string) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(n))
export const fdate = (s: string) => format(parseISO(s), 'd MMM yyyy')
export const fmonth = (s: string) => format(parseISO(s), 'MMMM yyyy')
export const ftime = (s: string) =>
  new Date(s).toLocaleTimeString('en-IN', { timeZone: TIMEZONE, hour: '2-digit', minute: '2-digit' })
export const hours = (a: string, b: string | null) =>
  b ? ((new Date(b).getTime() - new Date(a).getTime()) / 36e5).toFixed(1) + ' h' : '-'

export function PageHeader({ title, hint, action }: { title: string; hint?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </div>
      {action}
    </div>
  )
}

export function Panel({ title, children, className }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn('rounded-lg border bg-card p-5', className)}>
      {title && <h2 className="mb-4 text-sm font-medium text-muted-foreground">{title}</h2>}
      {children}
    </section>
  )
}

export function Stat({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) {
  return (
    <div className="rounded-lg border bg-card p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
    </div>
  )
}

const TONES = {
  neutral: 'bg-muted text-muted-foreground',
  good: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  warn: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  bad: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300',
}
export const STATUS_TONE: Record<string, keyof typeof TONES> = {
  pending: 'warn', approved: 'good', rejected: 'bad', paid: 'good', active: 'good', inactive: 'neutral',
}
export function Badge({ tone, children }: { tone?: keyof typeof TONES; children: string }) {
  return (
    <span className={cn('inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize', TONES[tone ?? STATUS_TONE[children] ?? 'neutral'])}>
      {children}
    </span>
  )
}

export function Table({ cols, empty, children }: { cols: string[]; empty?: string; children?: React.ReactNode[] | React.ReactNode }) {
  const rows = Array.isArray(children) ? children : children ? [children] : []
  return (
    <div className="overflow-x-auto rounded-lg border bg-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-xs text-muted-foreground">
            {cols.map((c) => <th key={c} className="px-4 py-3 font-medium">{c}</th>)}
          </tr>
        </thead>
        <tbody className="[&_td]:px-4 [&_td]:py-3 [&_tr:not(:last-child)]:border-b">
          {rows.length ? rows : (
            <tr><td colSpan={cols.length} className="!py-10 text-center text-muted-foreground">{empty ?? 'Nothing here yet'}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium">{label}</span>
      {children}
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  )
}
