
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const ROLE_HOME = {
  admin: "/admin",
  hr: "/hr",
  employee: "/employee",
} as const;

type Role = keyof typeof ROLE_HOME;

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const redirectTo = (path: string) => {
    const res = NextResponse.redirect(new URL(path, request.url));
    response.cookies.getAll().forEach((c) => res.cookies.set(c));
    return res;
  };

  const { pathname } = request.nextUrl;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return pathname === "/login" ? response : redirectTo("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const role = profile?.role as Role | undefined;
  if (!role) {
  await supabase.auth.signOut();
  return pathname === "/login" ? response : redirectTo("/login");
}

  if (pathname === "/login" || pathname === "/") {
    return redirectTo(ROLE_HOME[role]);
  }

  const section = pathname.split("/")[1];
  if (section !== role) {
    return redirectTo(ROLE_HOME[role]);
  }

  return response;
}

export const config = {
  matcher: ["/", "/login", "/admin/:path*", "/hr/:path*", "/employee/:path*"],
};