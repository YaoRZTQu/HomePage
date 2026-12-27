#!/usr/bin/env bash
set -euo pipefail

# Timeload 个人主页一键发布脚本（Mac -> timeload.top）
# 用法：在项目根目录执行 ./scripts/deploy.sh 或 pnpm run deploy

REMOTE_HOST="${DEPLOY_HOST:-timeload.top}"
REMOTE_DIR="${DEPLOY_DIR:-/var/www/my-homepage}"
APP_NAME="${DEPLOY_PM2_APP:-my-homepage}"
REMOTE_NODE_BIN="${DEPLOY_REMOTE_NODE_BIN:-/home/timeload/.nvm/versions/node/v25.8.2/bin}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${PROJECT_DIR}"

echo "==> [1/4] 正在同步本地代码到 ${REMOTE_HOST}:${REMOTE_DIR} ..."

# 禁用 macOS 扩展属性，避免生成 ._* 临时文件
export COPYFILE_DISABLE=1

tar --no-xattrs -czf - \
  --exclude='.git' \
  --exclude='node_modules' \
  --exclude='.next' \
  --exclude='.DS_Store' \
  --exclude='.env*' \
  --exclude='.deploy-tmp' \
  . | ssh -o BatchMode=yes -o ConnectTimeout=10 "${REMOTE_HOST}" "
    set -euo pipefail
    rm -rf '${REMOTE_DIR}/.deploy-tmp'
    mkdir -p '${REMOTE_DIR}/.deploy-tmp'
    tar --warning=no-unknown-keyword -xzf - -C '${REMOTE_DIR}/.deploy-tmp'
    rm -rf '${REMOTE_DIR}/src' '${REMOTE_DIR}/content' '${REMOTE_DIR}/public' '${REMOTE_DIR}/scripts'
    cp -a '${REMOTE_DIR}/.deploy-tmp/.' '${REMOTE_DIR}/'
    rm -rf '${REMOTE_DIR}/.deploy-tmp'
  "

echo "==> [2/4] 同步完成，开始在服务器安装依赖并校验构建 ..."

ssh -o BatchMode=yes -o ConnectTimeout=10 "${REMOTE_HOST}" "
  set -euo pipefail
  export PATH='${REMOTE_NODE_BIN}':\$PATH
  cd '${REMOTE_DIR}'
  pnpm install --frozen-lockfile
  pnpm lint
  pnpm build
"

echo "==> [3/4] 构建通过，重启 PM2 服务 (${APP_NAME}) ..."

ssh -o BatchMode=yes -o ConnectTimeout=10 "${REMOTE_HOST}" "
  set -euo pipefail
  export PATH='${REMOTE_NODE_BIN}':\$PATH
  pm2 restart '${APP_NAME}'
  sleep 2
  pm2 status '${APP_NAME}'
"

echo "==> [4/4] 校验线上访问状态 ..."
HTTP_CODE="$(curl -sL -o /dev/null -w '%{http_code}' --max-time 8 https://timeload.top/ 2>/dev/null || curl -s -o /dev/null -w '%{http_code}' --max-time 8 http://timeload.top/ || true)"
echo "线上响应状态码: ${HTTP_CODE} (https://timeload.top)"
echo "发布完成！"
