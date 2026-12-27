import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "项目",
  description: "精选项目、工程实验与持续迭代的个人作品。",
};

export default function ProjectsPage() {
  return (
    <Container className="py-12 sm:py-16">
      <header className="max-w-3xl animate-fade-up">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Projects</p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-5xl">项目与实验</h1>
        <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
          收录正在维护的个人项目、轻量效率工具与技术实验，持续更新中。
        </p>
      </header>
      <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 animate-fade-up-delay-1">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </Container>
  );
}
