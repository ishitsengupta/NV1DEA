'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS, type Role } from '@/lib/constants'
import { cn } from '@/lib/utils'

// links come from NAV_LINKS in lib/constants.ts, edit them there
export default function Sidebar({ role }: { role: Role }) {
  const path = usePathname()
  const links = NAV_LINKS[role]
  const active = (href: string) => (href === links[0].href ? path === href : path.startsWith(href))
  return (
    <aside className="border-b bg-sidebar md:w-56 md:shrink-0 md:border-b-0 md:border-r">
      <div className="px-5 py-4 text-sm font-semibold tracking-tight md:py-5">NV1DEA</div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              'whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors',
              active(l.href) ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
