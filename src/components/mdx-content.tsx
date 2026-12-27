import { isValidElement, type ReactNode } from "react";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { bundledLanguages, codeToHtml } from "shiki";
import { CopyCodeButton } from "@/components/copy-code-button";
import { createSlugger } from "@/lib/toc";
import { cn } from "@/lib/utils";

type MdxContentProps = {
  source: string;
  className?: string;
};

function getPlainText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(getPlainText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getPlainText(node.props.children);
  }
  return "";
}

async function HighlightedCodeBlock({ children }: { children?: ReactNode }) {
  let code = "";
  let language = "text";

  if (isValidElement<{ children?: ReactNode; className?: string }>(children)) {
    code = getPlainText(children.props.children).replace(/\n$/, "");
    const className = children.props.className ?? "";
    const match = /language-([\w-]+)/.exec(className);
    if (match?.[1]) {
      language = match[1].toLowerCase();
    }
  } else {
    code = getPlainText(children).replace(/\n$/, "");
  }

  const resolvedLang = language in bundledLanguages ? language : "text";
  const html = await codeToHtml(code, {
    lang: resolvedLang,
    themes: {
      light: "vitesse-light",
      dark: "vitesse-dark",
    },
    defaultColor: false,
  });

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-border bg-[var(--code-bg)] shadow-sm">
      <div className="flex items-center justify-between border-b border-border/80 bg-[var(--code-header)] px-3.5 py-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
          {language}
        </span>
        <CopyCodeButton code={code} />
      </div>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

export function MdxContent({ source, className }: MdxContentProps) {
  const slugger = createSlugger();

  const components = {
    a: ({ href = "", children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
      const isInternal = href.startsWith("/") || href.startsWith("#");

      if (isInternal) {
        return (
          <Link href={href} {...props}>
            {children}
          </Link>
        );
      }

      return (
        <a href={href} target="_blank" rel="noreferrer" {...props}>
          {children}
        </a>
      );
    },
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const id = slugger(getPlainText(children));
      return (
        <h2 id={id} className="group" {...props}>
          <a href={`#${id}`} className="no-underline hover:underline">
            {children}
          </a>
        </h2>
      );
    },
    h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const id = slugger(getPlainText(children));
      return (
        <h3 id={id} className="group" {...props}>
          <a href={`#${id}`} className="no-underline hover:underline">
            {children}
          </a>
        </h3>
      );
    },
    pre: ({ children }: React.HTMLAttributes<HTMLPreElement>) => (
      <HighlightedCodeBlock>{children}</HighlightedCodeBlock>
    ),
  };

  return (
    <div className={cn("mdx-content", className)}>
      <MDXRemote source={source} components={components} />
    </div>
  );
}
