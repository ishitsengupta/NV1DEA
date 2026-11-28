export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-sidebar p-4">
      <p className="text-sm font-semibold tracking-tight">NV1DEA</p>
      {children}
    </div>
  )
}
