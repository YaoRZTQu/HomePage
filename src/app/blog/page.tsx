import { Suspense } from "react";
import type { Metadata } from "next";
import { Rss } from "lucide-react";
import { BlogBrowser } from "@/components/blog-browser";
import { Container } from "@/components/container";
import { PostCard } from "@/components/post-card";
import { getAllTags, getPublishedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "文章",
  description: "关于软件工程、系统构建、工具链与长期学习的公开笔记。",
};

export default function BlogPage() {
  const posts = getPublishedPosts();
  const tags = getAllTags();

  return (
    <Container className="py-12 sm:py-16">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end animate-fade-up">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Blog</p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-5xl">写作与技术笔记</h1>
          <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
            记录工程实践、产品思考、工具链折腾与阶段性复盘，支持按标签或关键词快速筛选。
          </p>
        </div>
        <a
          href="/rss.xml"
          className="glass-button inline-flex w-fit items-center gap-1.5 rounded-lg border border-border bg-surface/80 px-3.5 py-2 text-xs font-medium text-muted hover:text-foreground"
        >
          <Rss className="size-3.5 text-accent" />
          订阅 RSS
        </a>
      </header>

      <Suspense
        fallback={
          <section className="mt-10 space-y-4">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </section>
        }
      >
        <BlogBrowser posts={posts} tags={tags} />
      </Suspense>
    </Container>
  );
}
