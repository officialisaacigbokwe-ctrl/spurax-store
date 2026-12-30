import type { ReactNode } from "react";
import BrandLogo from "@/components/BrandLogo";

const cards = [
  { title: "Fashion", note: "Styles from independent stores", icon: "M8 4l4 2 4-2 5 4-3 3-2-1v10H8V10l-2 1-3-3z" },
  { title: "Electronics", note: "Gadgets and accessories", icon: "M4 5h16v11H4zM2 20h20" },
  { title: "Your store", note: "List it, sell it, ship it", icon: "M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5" },
];

function Globe() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className="absolute -right-24 -top-16 w-[120%] max-w-2xl text-white/15"
    >
      <g stroke="currentColor" strokeWidth="1">
        <circle cx="200" cy="200" r="160" />
        <ellipse cx="200" cy="200" rx="70" ry="160" />
        <ellipse cx="200" cy="200" rx="125" ry="160" />
        <ellipse cx="200" cy="200" rx="160" ry="60" />
        <ellipse cx="200" cy="200" rx="160" ry="115" />
        <path d="M40 200h320M200 40v320" />
      </g>
      <g stroke="white" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 6">
        <path d="M110 250Q170 120 290 140" />
        <path d="M110 250Q230 250 300 270" />
      </g>
      <g fill="white">
        <circle cx="110" cy="250" r="5" />
        <circle cx="290" cy="140" r="5" />
        <circle cx="300" cy="270" r="5" />
      </g>
    </svg>
  );
}

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#f3f3f3] lg:grid lg:grid-cols-2">
      {/* Marketplace scene */}
      <section className="relative overflow-hidden bg-[#111111] px-6 py-8 text-white lg:flex lg:flex-col lg:justify-between lg:p-14">
        <Globe />

        <p className="relative text-xs font-medium uppercase tracking-[0.25em] text-white/60">
          Spurax Global Marketplace
        </p>

        <div className="relative mt-4 lg:mt-0">
          <h2 className="max-w-md text-2xl font-bold leading-tight lg:text-5xl">
            Shop freely. Sell boldly.
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">
            One marketplace for discovering products and growing your store.
          </p>

          <ul className="mt-10 hidden max-w-sm space-y-3 lg:block">
            {cards.map((card, index) => (
              <li
                key={card.title}
                className={`flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur ${
                  index === 1 ? "translate-x-10" : ""
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6" aria-hidden="true">
                    <path d={card.icon} />
                  </svg>
                </span>
                <span>
                  <span className="block text-sm font-semibold">{card.title}</span>
                  <span className="block text-xs text-white/50">{card.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative hidden text-xs text-white/40 lg:block">
          A branch of Spurax
        </p>
      </section>

      {/* Form side */}
      <section className="flex items-center justify-center px-4 py-10 lg:px-10">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm md:p-10">
          <BrandLogo />
          {children}
        </div>
      </section>
    </main>
  );
}