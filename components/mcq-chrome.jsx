import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { T } from "./t";

/** Breadcrumb trail for the MCQ pages. items: [{ href?, ur, en }] — the last is the current page. */
export function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 rtl:rotate-180" />}
            {item.href ? (
              <Link href={item.href} className="hover:text-primary hover:underline">
                <T ur={item.ur} en={item.en} />
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-foreground">
                <T ur={item.ur} en={item.en} />
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const MCQS_CRUMB = { href: "/mcqs", ur: "مفت MCQs", en: "Free MCQs" };
