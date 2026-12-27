import type { Metadata } from "next";
import { ArrowUpRight, Rss } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "关于",
  description: "关于 Timeload、近期在做的事以及联系方式。",
};

const nowItems = [
  "持续完善 timeload.top 个人主页与基于 MDX 的公开写作工作流。",
  "探索 AI 辅助开发、自动化脚本与个人效率工具链的结合。",
  "整理过往做过的软件与工程实践，逐步沉淀成可复用的项目与笔记。",
];

const focusAreas = ["软件工程", "Web 与界面设计", "AI 工具链", "Linux 与自动化", "个人知识系统"];

export default function AboutPage() {
  return (
    <Container className="py-12 sm:py-16">
      <header className="max-w-3xl animate-fade-up">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">About</p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-5xl">关于 Timeload</h1>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start animate-fade-up-delay-1">
        <div className="space-y-10">
          <section className="space-y-5 text-base leading-8 text-muted sm:text-lg">
            <p>
              你好，我是 <strong className="font-semibold text-foreground">Timeload</strong>
              。一名关注软件工程、清晰界面与实用工具的构建者。
            </p>
            <p>
              我习惯把复杂问题拆成可验证的小步推进，也相信克制的设计和持续的文字记录，能让长期项目越走越轻盈。这个站点用来安放我的项目实验、技术复盘与思考线索。
            </p>
          </section>

          <section className="glass-panel rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-accent" />
                <h2 className="text-lg font-semibold text-foreground">Now · 近况</h2>
              </div>
              <span className="font-mono text-xs text-muted">更新于 2026 年 12 月</span>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-muted sm:text-base">
              {nowItems.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-border/80 bg-surface/70 p-5">
            <h2 className="text-sm font-semibold text-foreground">关注方向</h2>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-md border border-border bg-background/70 px-2.5 py-1 text-xs font-medium text-muted"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-surface/70 p-5">
            <h2 className="text-sm font-semibold text-foreground">链接与订阅</h2>
            <div className="mt-3.5 space-y-2 text-sm">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-button flex items-center justify-between rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-muted hover:text-foreground"
              >
                <span className="inline-flex items-center gap-2">
                  <GitHubIcon className="size-4" />
                  GitHub (@{siteConfig.githubHandle})
                </span>
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={siteConfig.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-button flex items-center justify-between rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-muted hover:text-foreground"
              >
                <span>本站源码仓库</span>
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href="/rss.xml"
                className="glass-button flex items-center justify-between rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-muted hover:text-foreground"
              >
                <span className="inline-flex items-center gap-2">
                  <Rss className="size-4 text-accent" />
                  RSS 订阅源
                </span>
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </Container>
  );
}
