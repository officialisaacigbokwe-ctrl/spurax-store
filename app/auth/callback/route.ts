import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);

  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") || "/account";
  const next =
    nextParam.startsWith("/") && !nextParam.startsWith("//")
      ? nextParam
      : "/account";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const user = data.user;

      if (!user.user_metadata.accepted_terms_at) {
        if (searchParams.get("terms") === "1") {
          await supabase.auth.updateUser({
            data: { accepted_terms_at: new Date().toISOString() },
          });
        } else if (user.app_metadata.provider !== "email") {
          await supabase.auth.signOut();
          return NextResponse.redirect(`${origin}/sign-up?error=terms`);
        }
      }

      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/sign-in?error=link`);
}