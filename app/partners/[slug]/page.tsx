import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function PartnerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: partner } = await supabase
    .from("partners")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .eq("show_on_marketplace", true)
    .maybeSingle();

  if (!partner) notFound();

  return (
    <main className="min-h-screen bg-[#f3f3f3]">
      <header className="bg-[#111111] px-6 py-16 text-white">
        <div className="mx-auto max-w-3xl">
          <Link href="/partners" className="text-sm text-white/60">
            ← All partners
          </Link>
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-white/50">
            {partner.role}
          </p>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">
            {partner.name}
          </h1>
          <p className="mt-4 text-white/70">{partner.summary}</p>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-10">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          {partner.logo_url && (
            <img
              src={partner.logo_url}
              alt={`${partner.name} logo`}
              className="mb-6 h-20 w-20 object-contain"
            />
          )}
          <p className="whitespace-pre-line leading-8 text-gray-700">
            {partner.story || partner.summary}
          </p>
          {partner.website_url && (
            <a
              href={partner.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-black px-7 py-3.5 text-sm font-semibold text-white"
            >
              Visit {partner.name} →
            </a>
          )}
        </div>
      </article>
    </main>
  );
}