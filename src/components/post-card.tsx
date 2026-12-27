import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

type PostCardProps = {
  post: BlogPost;
  onTagClick?: (tag: string) => void;
};

const dateFormatter = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function PostCard({ post, onTagClick }: PostCardProps) {
  return (
    <article className="glass-card group rounded-xl border border-border/75 bg-surface/65 p-5 sm:p-6">
      <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs text-muted">
        <time dateTime={post.date}>{dateFormatter.format(new Date(post.date))}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime}</span>
      </div>
      <h2 className="text-lg font-semibold text-foreground sm:text-xl">
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 transition-colors group-hover:text-accent"
        >
          <span>{post.title}</span>
          <ArrowUpRight className="size-4 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </Link>
      </h2>
      <p className="mt-2.5 max-w-2xl text-sm leading-6 text-muted">{post.description}</p>
      {post.tags.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) =>
            onTagClick ? (
              <button
                key={tag}
                type="button"
                onClick={() => onTagClick(tag)}
                className="glass-button cursor-pointer rounded-md border border-border bg-background/60 px-2.5 py-1 text-xs font-medium text-muted hover:border-accent/50 hover:text-foreground"
              >
                #{tag}
              </button>
            ) : (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className="glass-button rounded-md border border-border bg-background/60 px-2.5 py-1 text-xs font-medium text-muted hover:border-accent/50 hover:text-foreground"
              >
                #{tag}
              </Link>
            ),
          )}
        </div>
      ) : null}
    </article>
  );
}
