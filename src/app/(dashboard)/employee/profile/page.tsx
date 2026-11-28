import { getMyProfile } from '@/app/actions/employee'
import ProfileForm from '@/components/forms/ProfileForm'
import { PageHeader, Panel, fdate } from '@/components/ui/bits'
import { ROLE_LABELS } from '@/lib/constants'
import type { Profile } from '@/types'

export default async function Page() {
  const p = (await getMyProfile()) as Profile
  const facts = [['Email', p.email], ['Role', ROLE_LABELS[p.role]], ['Department', p.departments?.name ?? '-'], ['Position', p.position ?? '-'], ['Joined', p.hire_date ? fdate(p.hire_date) : '-']]
  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title="Profile" />
      <Panel title="Details">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          {facts.map(([k, v]) => <div key={k}><dt className="text-muted-foreground">{k}</dt><dd className="mt-0.5 font-medium">{v}</dd></div>)}
        </dl>
      </Panel>
      <Panel title="Edit"><ProfileForm defaults={{ full_name: p.full_name, phone: p.phone ?? '' }} /></Panel>
    </div>
  )
}
