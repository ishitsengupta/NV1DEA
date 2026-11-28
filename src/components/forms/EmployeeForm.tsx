'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { createEmployee, updateEmployee, setEmployeeActive, deleteEmployee } from '@/app/actions/employee'
import { createEmployeeSchema, updateEmployeeSchema, type CreateEmployeeInput } from '@/lib/validations/employee'
import { ROLES, ROLE_LABELS } from '@/lib/constants'
import { Button } from '@/components/ui/button'
import { Field, inputCls } from '@/components/ui/bits'
import type { Profile } from '@/types'
import { run } from './run'

type Dept = { id: string; name: string }

export default function EmployeeForm({ departments, employee }: { departments: Dept[]; employee?: Profile }) {
  const router = useRouter()
  const edit = !!employee
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CreateEmployeeInput>({
    resolver: zodResolver(edit ? (updateEmployeeSchema as never) : createEmployeeSchema),
    defaultValues: employee
      ? { full_name: employee.full_name, role: employee.role, department_id: employee.department_id, position: employee.position ?? '', phone: employee.phone ?? '', salary: Number(employee.salary) }
      : { role: 'employee', department_id: null, salary: 0 },
  })

  async function onSubmit(v: CreateEmployeeInput) {
    const ok = edit ? await run(updateEmployee(employee!.id, v), 'Saved') : await run(createEmployee(v), 'Employee created')
    if (ok && !edit) router.push('/admin/employees')
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-lg border bg-card p-6 sm:grid-cols-2">
        <Field label="Full name" error={errors.full_name?.message}><input className={inputCls} {...register('full_name')} /></Field>
        {!edit && <Field label="Email" error={errors.email?.message}><input type="email" className={inputCls} {...register('email')} /></Field>}
        {!edit && <Field label="Temporary password" error={errors.password?.message}><input type="password" className={inputCls} {...register('password')} /></Field>}
        <Field label="Role">
          <select className={inputCls} {...register('role')}>{ROLES.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}</select>
        </Field>
        <Field label="Department">
          <select className={inputCls} {...register('department_id', { setValueAs: (v) => v || null })}>
            <option value="">None</option>
            {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </Field>
        <Field label="Position"><input className={inputCls} {...register('position')} /></Field>
        <Field label="Phone"><input className={inputCls} {...register('phone')} /></Field>
        <Field label="Monthly salary (INR)" error={errors.salary?.message}><input type="number" className={inputCls} {...register('salary', { valueAsNumber: true })} /></Field>
        <div className="sm:col-span-2"><Button type="submit" disabled={isSubmitting}>{edit ? 'Save changes' : 'Create employee'}</Button></div>
      </form>

      {edit && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-5">
          <p className="text-sm text-muted-foreground">{employee!.is_active ? 'Deactivating blocks this person from logging in.' : 'This account is deactivated.'}</p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => run(setEmployeeActive(employee!.id, !employee!.is_active), employee!.is_active ? 'Deactivated' : 'Reactivated')}>
              {employee!.is_active ? 'Deactivate' : 'Reactivate'}
            </Button>
            <Button variant="destructive" onClick={async () => { if (confirm('Delete this employee and all their records?') && (await run(deleteEmployee(employee!.id), 'Deleted'))) router.push('/admin/employees') }}>
              Delete
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
