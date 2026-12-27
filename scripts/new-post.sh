#!/usr/bin/env bash
set -euo pipefail

# 快速从模板新建一篇博客文章草稿
# 用法：./scripts/new-post.sh my-post-slug "文章标题（可选）"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
TEMPLATE_FILE="${PROJECT_DIR}/content/templates/post-template.mdx"
BLOG_DIR="${PROJECT_DIR}/content/blog"

if [ $# -lt 1 ]; then
  echo "用法：./scripts/new-post.sh <英文文件名slug> [可选：文章标题]"
  echo "示例：./scripts/new-post.sh hello-world \"我的第一篇笔记\""
  exit 1
fi

RAW_SLUG="$1"
TITLE="${2:-}"
SLUG="$(echo "${RAW_SLUG}" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9-]+/-/g; s/^-+//; s/-+$//')"

if [ -z "${SLUG}" ]; then
  echo "错误：请使用英文字母、数字和短横线作为文件名（例如 my-first-post）"
  exit 1
fi

TARGET_FILE="${BLOG_DIR}/${SLUG}.mdx"
if [ -e "${TARGET_FILE}" ]; then
  echo "错误：文章已存在 -> ${TARGET_FILE}"
  exit 1
fi

TODAY="$(date +%Y-%m-%d)"
mkdir -p "${BLOG_DIR}"
sed "s/YYYY-MM-DD/${TODAY}/g" "${TEMPLATE_FILE}" > "${TARGET_FILE}"

if [ -n "${TITLE}" ]; then
  ESCAPED_TITLE="$(printf '%s\n' "${TITLE}" | sed 's/[&/\]/\\&/g')"
  sed -i '' "s/这里填文章标题（简洁有力，建议 25 字以内）/${ESCAPED_TITLE}/" "${TARGET_FILE}"
fi

echo "已创建文章草稿：${TARGET_FILE}"
echo "下一步："
echo "  1. 打开该文件填写正文，准备发布时把 published: false 改为 published: true"
echo "  2. 运行 ./scripts/deploy.sh 一键发布上线"
