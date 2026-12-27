"use client";

import { useEffect, useState } from "react";
import type { TocHeading } from "@/lib/toc";
import { cn } from "@/lib/utils";

type TableOfContentsProps = {
  headings: TocHeading[];
};

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) {
      return;
    }

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-88px 0px -68% 0px", threshold: 0 },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <aside aria-label="文章目录" className="hidden lg:block">
      <div className="sticky top-24 rounded-xl border border-border/75 bg-surface/60 p-4 backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">目录</p>
        <nav className="mt-3 space-y-1.5 text-[13px]">
          {headings.map((heading) => (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              className={cn(
                "block rounded py-1 leading-snug transition-colors",
                heading.level === 3 ? "pl-3 text-xs" : "pl-0",
                activeId === heading.id
                  ? "font-medium text-accent"
                  : "text-muted hover:text-foreground",
              )}
            >
              {heading.text}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
