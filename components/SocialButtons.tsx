"use client";

import { useState } from "react";
import type { Provider } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

const providers: { id: Provider; label: string; path: string }[] = [
  {
    id: "google",
    label: "Google",
    path: "M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.19-1.79 4.13-1.15 1.15-2.93 2.4-6.05 2.4-4.83 0-8.6-3.89-8.6-8.72s3.77-8.72 8.6-8.72c2.6 0 4.51 1.03 5.91 2.35l2.31-2.31C18.75 1.44 16.13 0 12.48 0 5.87 0 .31 5.39.31 12s5.56 12 12.17 12c3.57 0 6.27-1.17 8.37-3.36 2.16-2.16 2.84-5.21 2.84-7.67 0-.76-.05-1.47-.17-2.05z",
  },
  {
    id: "x",
    label: "X",
    path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.25 6.93zM17.61 20.64h2.04L6.49 3.24H4.3z",
  },
  {
    id: "azure",
    label: "Microsoft",
    path: "M0 0h11.4v11.4H0zM12.6 0H24v11.4H12.6zM0 12.6h11.4V24H0zM12.6 12.6H24V24H12.6z",
  },
];

const buttonClass = [
  "flex items-center justify-center gap-2",
  "rounded-xl border border-gray-200 py-3",
  "text-sm font-medium transition",
  "hover:border-black hover:bg-[#f3f3f3]",
  "disabled:opacity-60",
].join(" ");

type Props = {
  getNext?: () => string;
  blocked?: string; // only sign-up passes this
};

export default function SocialButtons({ getNext, blocked }: Props) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");

  async function continueWith(provider: Provider) {
    if (blocked) {
      setMessage(blocked);
      return;
    }

    setBusy(provider);
    setMessage("");

    const next = getNext ? getNext() : "/account";
    const terms = blocked !== undefined ? "terms=1&" : "";
    const redirectTo =
      `${window.location.origin}/auth/callback?` +
      `${terms}next=${encodeURIComponent(next)}`;

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo,
        // Microsoft only returns the email if we ask for it.
        scopes: provider === "azure" ? "email" : undefined,
      },
    });

    if (error) {
      setMessage(error.message);
      setBusy("");
    }
  }

  return (
    <div className="mt-8">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {providers.map((item) => (
          <button
            key={item.id}
            type="button"
            disabled={busy !== ""}
            onClick={() => continueWith(item.id)}
            className={buttonClass}
          >
            <svg
              viewBox="0 0 24 24"
              fill="#111111"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d={item.path} />
            </svg>
            {busy === item.id ? "Opening..." : item.label}
          </button>
        ))}
      </div>

      {message && (
        <p className="mt-3 rounded-xl bg-[#f3f3f3] p-3 text-sm text-gray-600">
          {message}
        </p>
      )}

      <div className="mt-6 flex items-center gap-3 text-xs text-gray-400">
        <span className="h-px flex-1 bg-gray-200" />
        or use your email
        <span className="h-px flex-1 bg-gray-200" />
      </div>
    </div>
  );
}