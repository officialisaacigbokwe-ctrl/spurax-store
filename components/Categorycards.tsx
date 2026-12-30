import Link from "next/link";
import { CATEGORIES, categoryHref } from "@/lib/categories";

const lighting =
  "radial-gradient(circle at 20% 0%, #5a5a5a 0%, #222222 45%, #0d0d0d 100%)";

export default function CategoryCards({
  counts,
}: {
  counts: Map<string, number>;
}) {
  return (
    <div className="mt-4 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] lg:grid lg:grid-cols-5">
      {CATEGORIES.map((category) => {
        const count = counts.get(category.name) || 0;

        return (
          <Link
            key={category.name}
            href={categoryHref(category.name)}
            style={{ backgroundImage: lighting }}
            className="group relative flex h-44 w-36 shrink-0 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-4 text-white transition hover:-translate-y-1 hover:shadow-xl lg:w-auto"
          >
            <span
              aria-hidden="true"
              className="absolute -right-3 top-2 text-8xl opacity-40 grayscale transition duration-500 group-hover:scale-110 group-hover:opacity-80 group-hover:grayscale-0"
            >
              {category.emoji}
            </span>

            <span className="relative text-sm font-semibold leading-tight">
              {category.name}
            </span>

            <span className="relative mt-1 text-[11px] text-white/60">
              {count > 0
                ? `${count} item${count === 1 ? "" : "s"}`
                : "Explore"}
            </span>
          </Link>
        );
      })}
    </div>
  );
}