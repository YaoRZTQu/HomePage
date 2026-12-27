"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { PostCard } from "@/components/post-card";
import type { BlogPost } from "@/lib/blog";
import { cn } from "@/lib/utils";

type BlogBrowserProps = {
  posts: BlogPost[];
  tags: string[];
};

export function BlogBrowser({ posts, tags }: BlogBrowserProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTag = searchParams.get("tag") ?? "";
  const [query, setQuery] = useState("");

  const tagCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        map.set(tag, (map.get(tag) ?? 0) + 1);
      }
    }
    return map;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeTag && !post.tags.includes(activeTag)) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.description.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [posts, activeTag, query]);

  function selectTag(tag: string) {
    const next = tag === activeTag ? "" : tag;
    const params = new URLSearchParams(searchParams.toString());
    if (next) {
      params.set("tag", next);
    } else {
      params.delete("tag");
    }
    const qs = params.toString();
    router.replace(qs ? `/blog?${qs}` : "/blog", { scroll: false });
  }

  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => selectTag("")}
            className={cn(
              "glass-button cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
              !activeTag
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-surface/70 text-muted hover:text-foreground",
            )}
          >
            全部 ({posts.length})
          </button>
          {tags.map((tag) => {
            const isSelected = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => selectTag(tag)}
                className={cn(
                  "glass-button cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  isSelected
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface/70 text-muted hover:text-foreground",
                )}
              >
                #{tag} ({tagCounts.get(tag) ?? 0})
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索标题或标签..."
            aria-label="搜索文章"
            className="w-full rounded-lg border border-border bg-surface/80 py-2 pr-8 pl-9 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="清除搜索"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-muted hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <section className="space-y-4">
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} onTagClick={selectTag} />
          ))}
        </section>
      ) : (
        <div className="glass-panel rounded-xl p-10 text-center">
          <p className="text-sm text-muted">没有匹配的文章，换个关键词或标签试试。</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              selectTag("");
            }}
            className="glass-button mt-4 cursor-pointer rounded-md border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground"
          >
            重置筛选
          </button>
        </div>
      )}
    </div>
  );
}
