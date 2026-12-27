# 写作与一键发布指南

## 1. 新建一篇文章（自动套用模板 + 填好今天日期）

在 `/Users/timeload/Code/my-homepage` 目录执行：

```bash
./scripts/new-post.sh my-post-slug "文章标题"
```

会在 `content/blog/my-post-slug.mdx` 生成带完整大小标题引导的草稿（模板源文件位于 `content/templates/post-template.mdx`）。

## 2. 填写内容并标记可发布

打开生成的 `.mdx` 文件，按提示填写：
- `title`、`description`、`tags`
- 正文内容（从 `##` 二级标题开始，会自动生成右侧悬浮目录）
- 写完准备发布时，把顶部的 `published: false` 改为 `published: true`

## 3. Mac 本机一键发布上线

```bash
./scripts/deploy.sh
```

（如果终端已配置 `pnpm`，也可以执行 `pnpm run deploy`）

脚本会自动通过免密 SSH（`timeload.top`）将本地代码同步到服务器 `/var/www/my-homepage`，并自动完成 `pnpm install --frozen-lockfile`、`pnpm lint`、`pnpm build` 和 `pm2 restart my-homepage`。
