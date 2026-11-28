'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { updateMyProfile } from '@/app/actions/employee'
import { updateMyProfileSchema, type UpdateMyProfileInput } from '@/lib/validations/employee'
import { Button } from '@/components/ui/button'
import { Field, inputCls } from '@/components/ui/bits'
import { run } from './run'

export default function ProfileForm({ defaults }: { defaults: UpdateMyProfileInput }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<UpdateMyProfileInput>({ resolver: zodResolver(updateMyProfileSchema), defaultValues: defaults })
  return (
    <form onSubmit={handleSubmit((v) => run(updateMyProfile(v), 'Profile saved'))} className="grid gap-4 sm:grid-cols-2">
      <Field label="Full name" error={errors.full_name?.message}><input className={inputCls} {...register('full_name')} /></Field>
      <Field label="Phone"><input className={inputCls} {...register('phone')} /></Field>
      <div className="sm:col-span-2"><Button type="submit" disabled={isSubmitting}>Save</Button></div>
    </form>
  )
}
