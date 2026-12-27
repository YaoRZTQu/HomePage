import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import type { ProjectItem } from "@/lib/projects";

type ProjectCardProps = {
  project: ProjectItem;
};

const statusStyle: Record<ProjectItem["status"], string> = {
  上线运行: "border-accent/40 bg-accent/10 text-accent",
  持续迭代: "border-border bg-soft/80 text-foreground",
  探索中: "border-border bg-background/70 text-muted",
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="glass-card flex flex-col justify-between rounded-xl border border-border/80 bg-surface/70 p-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="font-mono text-xs text-muted">{project.year}</span>
            <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
          </div>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusStyle[project.status]}`}
          >
            {project.status}
          </span>
        </div>

        <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border/80 bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.liveUrl || project.repoUrl ? (
          <div className="flex flex-wrap items-center gap-3 border-t border-border/70 pt-3.5 text-xs font-medium">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-80"
              >
                <ExternalLink className="size-3.5" />
                在线访问
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
              >
                <GitHubIcon className="size-3.5" />
                源码仓库
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
