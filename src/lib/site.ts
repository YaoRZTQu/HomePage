export const siteConfig = {
  name: "Timeload",
  title: "Timeload — 个人主页与技术笔记",
  description: "专注软件工程、系统构建与工具打磨的个人主页与技术博客。",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://timeload.top").replace(/\/$/, ""),
  author: "Timeload",
  githubHandle: "YaoRZTQu",
  githubUrl: "https://github.com/YaoRZTQu",
  repoUrl: "https://github.com/YaoRZTQu/HomePage",
  icp: "蜀ICP备2024092839号-1",
  icpUrl: "https://beian.miit.gov.cn/",
} as const;
