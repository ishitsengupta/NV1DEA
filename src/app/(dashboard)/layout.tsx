import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server"
import { createClient } from "@/lib/supabase/server";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

// cacheComponents is ON in next.config.ts, so anything reading cookies (the session)
// has to sit under <Suspense>. Wrapping the whole shell covers every dashboard page.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="p-6 text-sm">Loading...</div>}>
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
    <div className="flex min-h-screen">
      <Sidebar role={profile.role} />
      <div className="flex flex-1 flex-col">
        <Navbar name={profile.full_name} role={profile.role} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
