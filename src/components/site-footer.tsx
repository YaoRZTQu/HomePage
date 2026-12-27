import Link from "next/link";
import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="pb-6">
      <Container className="pt-10">
        <div className="glass-panel flex flex-col gap-4 rounded-xl px-4 py-4 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js &amp; MDX.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a href="/rss.xml" className="transition-colors hover:text-foreground">
                RSS
              </a>
              <span aria-hidden="true">·</span>
              <a href="/sitemap.xml" className="transition-colors hover:text-foreground">
                Sitemap
              </a>
              <span aria-hidden="true">·</span>
              <Link href="/about" className="transition-colors hover:text-foreground">
                Now
              </Link>
            </div>
          </div>
          <a
            href={siteConfig.icpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button inline-flex w-fit items-center rounded-md border border-border/70 px-3 py-1.5 text-muted hover:text-foreground"
          >
            {siteConfig.icp}
          </a>
        </div>
      </Container>
    </footer>
  );
}
