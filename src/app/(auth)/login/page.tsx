'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { login } from '@/app/actions/auth'
import { loginSchema, type LoginInput } from '@/lib/validations/auth'
import { Button } from '@/components/ui/button'
import { Field, inputCls } from '@/components/ui/bits'

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) })

  async function onSubmit(values: LoginInput) {
    const res = await login(values) // on success the server redirects, so we only handle errors
    if (!res.success) toast.error(res.error)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-sm flex-col gap-4 rounded-lg border bg-card p-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">Log in with your work email.</p>
      </div>
      <Field label="Email" error={errors.email?.message}>
        <input type="email" autoComplete="email" className={inputCls} {...register('email')} />
      </Field>
      <Field label="Password" error={errors.password?.message}>
        <input type="password" autoComplete="current-password" className={inputCls} {...register('password')} />
      </Field>
      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-1">
        {isSubmitting ? 'Logging in...' : 'Log in'}
      </Button>
    </form>
  )
}
