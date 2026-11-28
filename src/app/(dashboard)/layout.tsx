import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server"
import { createClient } from "@/lib/supabase/server";
import Sidebar from "@/components/layout/Sidebar";
import { Skeleton, DashboardSkeleton } from "@/components/ui/Skeleton";
import Navbar from "@/components/layout/Navbar";

// cacheComponents is ON in next.config.ts, so anything reading cookies (the session)
// has to sit under <Suspense>. Wrapping the whole shell covers every dashboard page.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex min-h-screen flex-col md:flex-row">
        <div className="hidden w-56 shrink-0 space-y-3 border-r bg-sidebar p-5 md:block">
          <Skeleton className="mb-6 h-4 w-20" />
          {Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-7 w-full" />)}
        </div>
        <div className="flex-1 p-8"><DashboardSkeleton /></div>
      </div>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  await connection();
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();
  if (!profile) redirect("/login");

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role={profile.role} />
      <div className="flex flex-1 flex-col">
        <Navbar name={profile.full_name} role={profile.role} />
        <main className="mx-auto w-full max-w-5xl p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}
