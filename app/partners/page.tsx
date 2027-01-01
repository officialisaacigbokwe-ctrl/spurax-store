import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function PartnersPage() {
  const supabase = await createClient();
  const { data: partners } = await supabase
    .from("partners")
    .select("slug, name, role, summary, logo_url")
    .eq("is_published", true)
    .eq("show_on_marketplace", true)
    .order("sort_order")
    .order("created_at");

  return (
    <main className="min-h-screen bg-[#f3f3f3]">
      <header className="bg-[#111111] px-6 py-20 text-center text-white">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">
          Built together
        </p>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl">Our partners</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/60">
          The people and companies helping Spurax grow.
        </p>
      </header>

      <div className="mx-auto grid max-w-5xl gap-5 px-6 py-12 sm:grid-cols-2">
        {(partners ?? []).map((partner) => (
          <Link
            key={partner.slug}
            href={`/partners/${partner.slug}`}
            className="group rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-[#111111] text-2xl font-bold text-white">
              {partner.logo_url ? (
                <img
                  src={partner.logo_url}
                  alt=""
                  className="h-full w-full bg-white object-contain"
                />
              ) : (
                partner.name.charAt(0)
              )}
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-gray-400">
              {partner.role}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{partner.name}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              {partner.summary}
            </p>
            <p className="mt-6 text-sm font-semibold">Read the story →</p>
          </Link>
        ))}
      </div>

      {!partners?.length && (
        <p className="pb-12 text-center text-sm text-gray-500">
          Partners will appear here soon.
        </p>
      )}
    </main>
  );
}