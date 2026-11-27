'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { login } from '@/app/actions/auth'
import { loginSchema, type LoginInput } from '@/lib/validations/auth'
import { Button } from '@/components/ui/button'

// bare-bones on purpose, restyle it however you want. The wiring is the important part.
export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) })

  async function onSubmit(values: LoginInput) {
    const res = await login(values) // on success the server redirects, so we only handle errors
    if (!res.success) toast.error(res.error)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-sm flex-col gap-3">
      <h1 className="text-xl font-semibold">Log in</h1>
      <input type="email" placeholder="Email" className="rounded border px-3 py-2" {...register('email')} />
      {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
      <input type="password" placeholder="Password" className="rounded border px-3 py-2" {...register('password')} />
      {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in...' : 'Log in'}
      </Button>
    </form>
  )
}
