'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { applyLeave } from '@/app/actions/leaves'
import { leaveSchema, type LeaveInput } from '@/lib/validations/leave'
import { LEAVE_TYPES, LEAVE_TYPE_LABELS } from '@/lib/constants'
import { Button } from '@/components/ui/button'
import { Field, inputCls } from '@/components/ui/bits'
import { run } from './run'

export default function ApplyLeave() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<LeaveInput>({ resolver: zodResolver(leaveSchema), defaultValues: { type: 'casual' } })
  return (
    <form
      onSubmit={handleSubmit(async (v) => { if (await run(applyLeave(v), 'Leave requested')) reset() })}
      className="grid gap-4 sm:grid-cols-2"
    >
      <Field label="Type">
        <select className={inputCls} {...register('type')}>
          {LEAVE_TYPES.map((t) => <option key={t} value={t}>{LEAVE_TYPE_LABELS[t]}</option>)}
        </select>
      </Field>
      <div className="hidden sm:block" />
      <Field label="From" error={errors.start_date?.message}><input type="date" className={inputCls} {...register('start_date')} /></Field>
      <Field label="To" error={errors.end_date?.message}><input type="date" className={inputCls} {...register('end_date')} /></Field>
      <div className="sm:col-span-2">
        <Field label="Reason (optional)" error={errors.reason?.message}>
          <textarea rows={2} className={inputCls + ' h-auto py-2'} {...register('reason')} />
        </Field>
      </div>
      <div className="sm:col-span-2"><Button type="submit" disabled={isSubmitting}>Request leave</Button></div>
    </form>
  )
}
