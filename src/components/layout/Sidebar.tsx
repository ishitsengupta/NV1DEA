import Link from 'next/link'
import { NAV_LINKS, type Role } from '@/lib/constants'

// links come from NAV_LINKS in lib/constants.ts, edit them there
export default function Sidebar({ role }: { role: Role }) {
  return (
    <aside className="w-56 border-r p-4">
      <nav className="flex flex-col gap-1">
        {NAV_LINKS[role].map((l) => (
          <Link key={l.href} href={l.href} className="rounded px-3 py-2 hover:bg-muted">
            {l.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
