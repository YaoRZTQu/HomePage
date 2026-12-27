"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitHubIcon } from "@/components/icons";
import { Container } from "@/components/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/projects", label: "项目" },
  { href: "/blog", label: "文章" },
  { href: "/about", label: "关于" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-transparent pt-3">
      <Container className="px-3 sm:px-6 lg:px-8">
        <div className="glass-panel flex h-[54px] items-center justify-between gap-2 rounded-xl px-3 sm:px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-85"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-md bg-accent text-xs font-bold text-accent-foreground">
              T
            </span>
            <span>{siteConfig.name}</span>
          </Link>

          <nav aria-label="主导航" className="flex items-center gap-0.5 text-[13px] sm:gap-1">
            {navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "glass-button rounded-md px-2.5 py-1.5 transition-colors sm:px-3",
                    isActive
                      ? "bg-soft font-medium text-foreground"
                      : "text-muted hover:bg-soft/70 hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub 主页"
              title="GitHub"
              className="glass-button hidden size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-soft hover:text-foreground sm:inline-flex"
            >
              <GitHubIcon className="size-4" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </Container>
    </header>
  );
}
