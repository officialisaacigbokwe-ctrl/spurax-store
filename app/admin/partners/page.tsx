"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Partner = {
  id?: string;
  name: string;
  role: string;
  summary: string;
  story: string;
  website_url: string;
  logo_url: string;
  show_on_main: boolean;
  show_on_marketplace: boolean;
  is_published: boolean;
  sort_order: number;
};

const EMPTY: Partner = {
  name: "",
  role: "",
  summary: "",
  story: "",
  website_url: "",
  logo_url: "",
  show_on_main: true,
  show_on_marketplace: true,
  is_published: true,
  sort_order: 0,
};

const FIELDS = [
  ["name", "Name"],
  ["role", "Role, e.g. Development partner"],
  ["summary", "One-line summary"],
  ["website_url", "Website (https://...)"],
] as const;

const TOGGLES = [
  ["show_on_main", "Show on main site"],
  ["show_on_marketplace", "Show on marketplace"],
  ["is_published", "Published"],
] as const;

const inputClass =
  "mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black";

export default function AdminPartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [draft, setDraft] = useState<Partner | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    const response = await fetch("/api/admin/partners");
    const result = await response.json().catch(() => null);

    if (!response.ok) {
      setMessage(result?.error || "Could not load.");
      return;
    }

    setPartners(result.partners);
  }

  useEffect(() => {
    load();
  }, []);

  function set(field: keyof Partner, value: string | number | boolean) {
    setDraft((current) => current && { ...current, [field]: value });
  }

  async function send(url: string, options: RequestInit, done: string) {
    setBusy(true);
    setMessage("");

    const response = await fetch(url, options);
    const result = await response.json().catch(() => null);

    setBusy(false);

    if (!response.ok) {
      setMessage(result?.error || "Something went wrong.");
      return;
    }

    setDraft(null);
    setMessage(done);
    load();
  }

  async function uploadLogo(file: File) {
    setBusy(true);

    const data = new FormData();
    data.append("file", file);

    const response = await fetch("/api/admin/site-upload", {
      method: "POST",
      body: data,
    });
    const result = await response.json().catch(() => null);

    setBusy(false);

    if (response.ok) set("logo_url", result.url);
    else setMessage(result?.error || "Upload failed.");
  }

  return (
    <main className="min-h-screen bg-[#f7f7f7] px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/admin" className="text-sm text-gray-500 hover:text-black">
          ← Admin panel
        </Link>

        <header className="mt-6 rounded-3xl bg-[#111111] p-8 text-white">
          <p className="text-xs uppercase tracking-[0.25em] text-white/50">
            Spurax Admin
          </p>
          <h1 className="mt-3 text-4xl font-bold">Partners</h1>
          <p className="mt-2 text-sm text-white/60">
            One list for both of your sites.
          </p>
          <button
            onClick={() => setDraft({ ...EMPTY })}
            className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
          >
            + Add partner
          </button>
        </header>

        {message && (
          <p className="mt-4 rounded-2xl bg-white p-4 text-sm">{message}</p>
        )}

        {draft && (
          <section className="mt-6 space-y-4 rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">
              {draft.id ? "Edit partner" : "New partner"}
            </h2>

            {FIELDS.map(([field, label]) => (
              <label key={field} className="block text-sm font-medium">
                {label}
                <input
                  value={draft[field]}
                  onChange={(e) => set(field, e.target.value)}
                  className={inputClass}
                />
              </label>
            ))}

            <label className="block text-sm font-medium">
              Story: what they do and what they have done
              <textarea
                rows={6}
                value={draft.story}
                onChange={(e) => set("story", e.target.value)}
                className={inputClass}
              />
            </label>

            <label className="block text-sm font-medium">
              Logo
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadLogo(file);
                }}
                className={inputClass}
              />
            </label>

            {draft.logo_url && (
              <img
                src={draft.logo_url}
                alt="Logo preview"
                className="h-20 w-20 rounded-2xl border object-contain"
              />
            )}

            <label className="block text-sm font-medium">
              Position (0 shows first)
              <input
                type="number"
                value={draft.sort_order}
                onChange={(e) => set("sort_order", Number(e.target.value))}
                className={inputClass}
              />
            </label>

            {TOGGLES.map(([field, label]) => (
              <label key={field} className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={draft[field]}
                  onChange={(e) => set(field, e.target.checked)}
                  className="h-4 w-4"
                />
                {label}
              </label>
            ))}

            <div className="flex gap-3">
              <button
                disabled={busy}
                onClick={() =>
                  send(
                    "/api/admin/partners",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(draft),
                    },
                    "Saved."
                  )
                }
                className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white disabled:opacity-50"
              >
                {busy ? "Please wait..." : "Save"}
              </button>
              <button
                onClick={() => setDraft(null)}
                className="rounded-full border px-6 py-3 text-sm"
              >
                Cancel
              </button>
            </div>
          </section>
        )}

        <ul className="mt-6 space-y-3">
          {partners.map((partner) => (
            <li
              key={partner.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-5 shadow-sm"
            >
              <div>
                <p className="font-semibold">{partner.name}</p>
                <p className="text-sm text-gray-500">
                  {partner.role}
                  {!partner.is_published && " · Hidden"}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setDraft(partner)}
                  className="rounded-full border border-black px-4 py-2 text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete ${partner.name}?`)) {
                      send(
                        `/api/admin/partners?id=${partner.id}`,
                        { method: "DELETE" },
                        "Deleted."
                      );
                    }
                  }}
                  className="rounded-full border border-red-300 px-4 py-2 text-sm text-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}