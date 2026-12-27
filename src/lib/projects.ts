export type ProjectStatus = "上线运行" | "持续迭代" | "探索中";

export type ProjectItem = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  status: ProjectStatus;
  stack: string[];
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
  year: string;
};

export const projects: ProjectItem[] = [
  {
    slug: "timeload-homepage",
    name: "Timeload 个人主页",
    summary: "克制、轻量的个人主页与 MDX 博客系统。",
    description:
      "基于 Next.js App Router、Tailwind CSS v4 与本地 MDX 搭建的个人站点，支持标签筛选、文章目录、代码语法高亮、RSS 订阅与明暗主题切换，部署于阿里云 ECS。",
    status: "上线运行",
    stack: ["Next.js 16", "React 19", "Tailwind CSS v4", "MDX", "Shiki"],
    featured: true,
    liveUrl: "https://timeload.top",
    repoUrl: "https://github.com/YaoRZTQu/HomePage",
    year: "2026",
  },
  {
    slug: "knowledge-writing-workflow",
    name: "本地优先写作与知识流",
    summary: "用纯文本与 MDX 串联日常笔记、项目复盘与公开博客。",
    description:
      "探索从碎片想法到公开文章的低摩擦工作流：文章以版本化 MDX 管理，兼顾阅读排版、元信息规范与长期可迁移性。",
    status: "持续迭代",
    stack: ["MDX", "TypeScript", "Markdown", "Git"],
    featured: true,
    year: "2026",
  },
  {
    slug: "ai-tooling-lab",
    name: "AI 与效率工具实验",
    summary: "面向日常开发、运维与信息整理的自动化小工具合集。",
    description:
      "持续试验 CLI 工具、Agent 协作流与轻量 Web 界面，把重复性的工程与运维动作沉淀成可复用的小工具。",
    status: "探索中",
    stack: ["TypeScript", "Python", "CLI", "Linux"],
    featured: false,
    year: "2026",
  },
];

export function getFeaturedProjects(): ProjectItem[] {
  return projects.filter((project) => project.featured);
}
