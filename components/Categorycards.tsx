import Link from "next/link";
import { CATEGORIES, categoryHref } from "@/lib/categories";

const images: Record<string, string> = {
  "Women's Clothes": "women",
  "Men's Clothes": "men",
  "Shoes": "shoes",
  "Bags": "bags",
  "Accessories": "accessories",
  "Beauty & Skincare": "beauty",
  "Kids & Baby": "kids",
  "Phones & Gadgets": "phones",
  "Electronics": "electronics",
  "Home & Living": "home",
  "Food & Groceries": "food",
  "Health & Wellness": "health",
  "Sports & Fitness": "sports",
  "Books & Stationery": "books",
  "Other": "other",
};

export default function CategoryCards({
  counts,
}: {
  counts: Map<string, number>;
}) {
  return (
    <div className="mt-4 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none]">
      {CATEGORIES.map((category) => {
        const count = counts.get(category.name) || 0;

        return (
          <Link
            key={category.name}
            href={categoryHref(category.name)}
            className="group relative flex h-28 w-24 shrink-0 flex-col items-center justify-end overflow-hidden rounded-2xl bg-[#2a2a2a] p-2 text-center text-white sm:h-32 sm:w-28"
          >
            <span
              aria-hidden="true"
              style={{
                backgroundImage: `url(/categories/${images[category.name]}.jpg)`,
              }}
              className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-black/45" />

            <span className="relative text-xs font-semibold leading-tight">
              {category.name}
            </span>

            {count > 0 && (
              <span className="relative text-[10px] text-white/70">
                {count} item{count === 1 ? "" : "s"}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}