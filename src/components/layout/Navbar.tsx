import { logout } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { ROLE_LABELS, type Role } from '@/lib/constants'

export default function Navbar({ name, role }: { name: string; role: Role }) {
  return (
    <header className="flex items-center justify-end gap-4 border-b px-6 py-3">
      <div className="text-right leading-tight">
        <p className="text-sm font-medium">{name || 'User'}</p>
        <p className="text-xs text-muted-foreground">{ROLE_LABELS[role]}</p>
      </div>
      <form action={logout}>
        <Button type="submit" variant="outline" size="sm">Log out</Button>
      </form>
    </header>
  )
}
