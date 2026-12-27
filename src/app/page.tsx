import Link from "next/link";
import { ArrowRight, BookOpen, FolderGit2, Rss, UserRound } from "lucide-react";
import { Container } from "@/components/container";
import { PostCard } from "@/components/post-card";
import { ProjectCard } from "@/components/project-card";
import { getPublishedPosts } from "@/lib/blog";
import { getFeaturedProjects } from "@/lib/projects";

const quickEntries = [
  {
    href: "/projects",
    title: "项目与实验",
    description: "做过的网站、工具与持续迭代的原型",
    icon: FolderGit2,
  },
  {
    href: "/blog",
    title: "写作与笔记",
    description: "工程实践、工具链记录与公开思考",
    icon: BookOpen,
  },
  {
    href: "/about",
    title: "关于与近况",
    description: "个人背景、近期专注方向与链接",
    icon: UserRound,
  },
];

export default function Home() {
  const featuredProjects = getFeaturedProjects();
  const recentPosts = getPublishedPosts().slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      <Container className="py-12 sm:py-20">
        {/* Hero */}
        <section className="mx-auto max-w-4xl text-center animate-fade-up">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-muted shadow-sm backdrop-blur">
            <span className="size-2 rounded-full bg-accent" />
            <span>Timeload · timeload.top</span>
          </div>

          <h1 className="mx-auto max-w-3xl text-[38px] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-[66px]">
            Build quietly.
            <br />
            Think clearly.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            专注软件工程、系统构建与工具打磨的个人空间。这里整理着我正在推进的项目、写下的技术笔记与长期实验。
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/projects"
              className="glass-button inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:opacity-95"
            >
              浏览项目
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/blog"
              className="glass-button inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-soft"
            >
              阅读文章
            </Link>
            <Link
              href="/about"
              className="glass-button inline-flex items-center gap-2 rounded-lg border border-border/70 bg-transparent px-4 py-2.5 text-sm font-medium text-muted hover:bg-soft/70 hover:text-foreground"
            >
              关于我
            </Link>
          </div>

          {/* Clickable Quick Entries */}
          <div className="glass-panel mx-auto mt-12 grid max-w-3xl gap-2.5 rounded-2xl p-2.5 sm:grid-cols-3 animate-fade-up-delay-1">
            {quickEntries.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="glass-card group flex flex-col items-start rounded-xl border border-transparent bg-background/60 p-4 text-left"
                >
                  <div className="flex w-full items-center justify-between">
                    <Icon className="size-5 text-accent" />
                    <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                  <span className="mt-3 text-sm font-semibold text-foreground">{item.title}</span>
                  <span className="mt-1 text-xs leading-5 text-muted">{item.description}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured Projects Preview */}
        <section className="mt-20 sm:mt-24 animate-fade-up-delay-2">
          <div className="flex items-end justify-between gap-4 border-b border-border/80 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Selected Work
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">精选项目</h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              全部项目
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        {/* Recent Writing Preview */}
        <section className="mt-20 sm:mt-24">
          <div className="flex items-end justify-between gap-4 border-b border-border/80 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Recent Writing
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">近期文章</h2>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <a
                href="/rss.xml"
                className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
              >
                <Rss className="size-3.5" />
                RSS
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 font-medium text-muted transition-colors hover:text-accent"
              >
                全部文章
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {recentPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
