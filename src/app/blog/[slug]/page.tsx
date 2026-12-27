import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { MdxContent } from "@/components/mdx-content";
import { TableOfContents } from "@/components/table-of-contents";
import { getAdjacentPosts, getPostBySlug, getPublishedPosts } from "@/lib/blog";
import { extractHeadings } from "@/lib/toc";

const dateFormatter = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) {
    return {
      title: "文章未找到",
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  const headings = extractHeadings(post.content);
  const { prev, next } = getAdjacentPosts(post.slug);

  return (
    <Container className="py-10 sm:py-16">
      <Link
        href="/blog"
        className="glass-button inline-flex items-center gap-2 rounded-md border border-border/70 bg-surface/70 px-3 py-1.5 text-xs font-medium text-muted hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        返回文章列表
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-start">
        <article className="min-w-0">
          <header className="border-b border-border pb-8">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted">
              <time dateTime={post.date}>{dateFormatter.format(new Date(post.date))}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
            </div>
            <h1 className="text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{post.description}</p>
            {post.tags.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="glass-button rounded-md border border-border bg-surface/70 px-3 py-1 text-xs font-medium text-muted hover:border-accent/50 hover:text-foreground"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            ) : null}
          </header>

          <MdxContent source={post.content} className="mt-10" />

          {prev || next ? (
            <nav
              aria-label="上下篇文章"
              className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  href={`/blog/${prev.slug}`}
                  className="glass-card rounded-xl border border-border/80 bg-surface/65 p-4"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-muted">
                    <ArrowLeft className="size-3.5" />
                    上一篇
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-foreground">{prev.title}</p>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link
                  href={`/blog/${next.slug}`}
                  className="glass-card rounded-xl border border-border/80 bg-surface/65 p-4 text-right"
                >
                  <span className="inline-flex items-center justify-end gap-1 text-xs text-muted">
                    下一篇
                    <ArrowRight className="size-3.5" />
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-foreground">{next.title}</p>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </article>

        <TableOfContents headings={headings} />
      </div>
    </Container>
  );
}
