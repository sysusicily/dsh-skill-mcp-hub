#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# 一键发布本插件到 npm 官方 registry（默认自动递增 patch 版本号）。
#
# 用法：
#   ./scripts/publish-npm.sh                  # 自动 patch 升版 → 校验/测试/构建 → 发布到 npm
#   ./scripts/publish-npm.sh --dry-run        # 完整预演（不改版本号、不发布、无需登录）
#   ./scripts/publish-npm.sh --bump minor     # 指定升版类型 (patch|minor|major|x.y.z)
#   ./scripts/publish-npm.sh --no-bump        # 不改版本号，直接发布当前版本
#   ./scripts/publish-npm.sh --install-desktop # 发布后自动等待索引并切换桌面端 profile
#   ./scripts/publish-npm.sh -y --otp 123456  # 跳过确认并传入 2FA 验证码
#
# 其它选项：
#   --tag <tag>           指定 npm dist-tag（默认 latest）
#   --registry <url>      指定 registry（默认 https://registry.npmjs.org/）
#   --profile <dir>       指定 DSH profile 目录（默认 ~/.dsh/profiles/desktop）
#   --skip-tests          跳过 vitest 单元测试
#   --skip-git-check      允许工作区有未提交修改时继续发布
#   -h, --help            显示帮助
# ---------------------------------------------------------------------------

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

REGISTRY="https://registry.npmjs.org/"
TAG="latest"
BUMP="patch"
OTP=""
DRY_RUN=0
ASSUME_YES=0
SKIP_TESTS=0
SKIP_GIT_CHECK=0
INSTALL_DESKTOP=0
PROFILE_DIR="${HOME}/.dsh/profiles/desktop"

ORIG_VERSION=""
BUMPED=0
PUBLISHED=0

# --- 小工具 ----------------------------------------------------------------
die()  { printf '\n✗ %s\n' "$*" >&2; exit 1; }
info() { printf '→ %s\n' "$*"; }
ok()   { printf '✓ %s\n' "$*"; }
warn() { printf '⚠ %s\n' "$*" >&2; }

usage() {
  sed -n '2,20p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'
}

read_pkg() {
  node -e "const p=require('./package.json'); console.log(p[$1] ?? '')"
}

compute_next_version() {
  node -e "
const cur = process.argv[1];
const bump = process.argv[2];
if (!bump || bump === 'none') { console.log(cur); process.exit(0); }
const m = /^(\d+)\.(\d+)\.(\d+)(?:-(.+))?$/.exec(cur);
if (!m) { console.error('无法解析版本号: ' + cur); process.exit(1); }
const [maj, min, pat] = [Number(m[1]), Number(m[2]), Number(m[3])];
if (bump === 'patch') console.log(maj + '.' + min + '.' + (pat + 1));
else if (bump === 'minor') console.log(maj + '.' + (min + 1) + '.0');
else if (bump === 'major') console.log((maj + 1) + '.0.0');
else if (/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(bump)) console.log(bump);
else { console.error('不支持的 --bump 值: ' + bump); process.exit(1); }
" "$1" "$2"
}

restore_version_on_exit() {
  if [ "$BUMPED" -eq 1 ] && [ "$PUBLISHED" -eq 0 ] && [ -n "$ORIG_VERSION" ]; then
    warn "发布未完成，正在把 package.json 版本号恢复为 $ORIG_VERSION..."
    npm version "$ORIG_VERSION" --no-git-tag-version --allow-same-version >/dev/null 2>&1 || true
  fi
}
trap restore_version_on_exit EXIT

# --- 参数解析 --------------------------------------------------------------
while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run)         DRY_RUN=1; shift ;;
    -y|--yes)          ASSUME_YES=1; shift ;;
    --skip-tests)      SKIP_TESTS=1; shift ;;
    --skip-git-check)  SKIP_GIT_CHECK=1; shift ;;
    --install-desktop) INSTALL_DESKTOP=1; shift ;;
    --no-bump)         BUMP="none"; shift ;;
    --bump)            [ $# -ge 2 ] || die "--bump 需要参数 (patch|minor|major|x.y.z)"; BUMP="$2"; shift 2 ;;
    --tag)             [ $# -ge 2 ] || die "--tag 需要参数"; TAG="$2"; shift 2 ;;
    --registry)        [ $# -ge 2 ] || die "--registry 需要参数"; REGISTRY="$2"; shift 2 ;;
    --otp)             [ $# -ge 2 ] || die "--otp 需要参数"; OTP="$2"; shift 2 ;;
    --profile)         [ $# -ge 2 ] || die "--profile 需要参数"; PROFILE_DIR="$2"; shift 2 ;;
    -h|--help)         usage; exit 0 ;;
    *)                 die "未知参数：$1（用 --help 查看用法）" ;;
  esac
done

# --- 环境检查 --------------------------------------------------------------
command -v node >/dev/null 2>&1 || die "未找到 node"
command -v npm  >/dev/null 2>&1 || die "未找到 npm"
command -v pnpm >/dev/null 2>&1 || die "未找到 pnpm"

PKG_NAME="$(read_pkg "'name'")"
ORIG_VERSION="$(read_pkg "'version'")"
[ -n "$PKG_NAME" ]     || die "package.json 缺少 name"
[ -n "$ORIG_VERSION" ] || die "package.json 缺少 version"

TARGET_VERSION="$(compute_next_version "$ORIG_VERSION" "$BUMP")"

SCOPE=""
if [[ "$PKG_NAME" == @*/* ]]; then
  SCOPE="${PKG_NAME#@}"
  SCOPE="${SCOPE%%/*}"
fi

printf '\n=== 发布准备：%s %s -> %s ===\n' "$PKG_NAME" "$ORIG_VERSION" "$TARGET_VERSION"
info "Registry：$REGISTRY"
info "Dist-tag：$TAG"

# --- Git 状态检查 ----------------------------------------------------------
if [ "$DRY_RUN" -eq 0 ] && [ "$SKIP_GIT_CHECK" -eq 0 ] && command -v git >/dev/null 2>&1; then
  if [ -n "$(git status --porcelain)" ]; then
    warn "当前 git 工作区有未提交改动："
    git status -s >&2
    die "请先提交改动，或加 --skip-git-check 强制继续。"
  fi
fi

# --- npm 登录检查 ----------------------------------------------------------
NPM_USER=""
if NPM_USER="$(npm whoami --registry="$REGISTRY" 2>/dev/null)"; then
  ok "已登录 npm 账号：$NPM_USER"
  if [ -n "$SCOPE" ] && [ "$NPM_USER" != "$SCOPE" ]; then
    warn "当前账号 '$NPM_USER' 与包 scope '@$SCOPE' 不同；请确认 '$NPM_USER' 已在 npm 上拥有 '@$SCOPE' 组织并具备发布权限。"
  fi
else
  if [ "$DRY_RUN" -eq 1 ]; then
    warn "当前未登录 npm（--dry-run 模式继续预演）。正式发布前请先运行：npm login --registry=$REGISTRY"
  else
    die "当前未登录 npm。请先运行：npm login --registry=$REGISTRY"
  fi
fi

# --- 检查远端是否已存在目标版本 --------------------------------------------
if EXISTING="$(npm view "${PKG_NAME}@${TARGET_VERSION}" version --registry="$REGISTRY" 2>/dev/null)" && [ -n "$EXISTING" ]; then
  if [ "$DRY_RUN" -eq 1 ]; then
    warn "远端已存在 ${PKG_NAME}@${TARGET_VERSION}，正式发布前请换用 --bump minor / --bump x.y.z。"
  else
    die "远端已存在 ${PKG_NAME}@${TARGET_VERSION}。npm 不允许覆盖已发布版本，请换用 --bump minor 或指定更高版本号。"
  fi
else
  ok "远端尚无 ${PKG_NAME}@${TARGET_VERSION}，可以发布。"
fi

# --- 质量门禁：typecheck / test / build -----------------------------------
info "运行类型检查 (pnpm typecheck)..."
pnpm typecheck
ok "类型检查通过"

if [ "$SKIP_TESTS" -eq 0 ]; then
  info "运行单元测试 (pnpm test)..."
  pnpm test
  ok "单元测试通过"
else
  warn "已跳过单元测试 (--skip-tests)"
fi

info "构建产物 (pnpm build)..."
pnpm build
ok "构建完成"

# --- 发布参数组装 ----------------------------------------------------------
PUBLISH_ARGS=(publish --access public --registry="$REGISTRY" --tag "$TAG")
if [ -n "$OTP" ]; then
  PUBLISH_ARGS+=(--otp "$OTP")
fi

# --- dry-run 预览 ----------------------------------------------------------
if [ "$DRY_RUN" -eq 1 ]; then
  info "检查待发布包内容..."
  npm "${PUBLISH_ARGS[@]}" --dry-run
  printf '\n'
  ok "dry-run 完成（未修改版本号，未发布）。预计正式发布版本：${PKG_NAME}@${TARGET_VERSION}"
  printf '\n一键发布命令：\n  ./scripts/publish-npm.sh\n\n'
  exit 0
fi

# --- 最终确认 --------------------------------------------------------------
if [ "$ASSUME_YES" -eq 0 ]; then
  printf '\n即将把 %s 从 %s 升至 %s 并公开推送到 %s (tag=%s)\n' "$PKG_NAME" "$ORIG_VERSION" "$TARGET_VERSION" "$REGISTRY" "$TAG"
  read -r -p "确认发布？[y/N] " REPLY
  case "$REPLY" in
    y|Y|yes|YES) ;;
    *) die "已取消发布。" ;;
  esac
fi

# --- 写入新版本号 ----------------------------------------------------------
if [ "$BUMP" != "none" ]; then
  info "更新 package.json 版本号：$ORIG_VERSION -> $TARGET_VERSION"
  npm version "$TARGET_VERSION" --no-git-tag-version >/dev/null
  BUMPED=1
  ok "package.json 已更新为 $TARGET_VERSION"
fi

# --- 执行发布 --------------------------------------------------------------
info "正在发布 ${PKG_NAME}@${TARGET_VERSION}..."
npm "${PUBLISH_ARGS[@]}"
PUBLISHED=1
ok "已发布：${PKG_NAME}@${TARGET_VERSION}"

# --- 可选：等待索引并切换桌面端 profile 到 npm 包名安装 --------------------
if [ "$INSTALL_DESKTOP" -eq 1 ]; then
  [ -d "$PROFILE_DIR" ] || die "找不到 profile 目录：$PROFILE_DIR"
  info "等待 npm registry 索引 ${PKG_NAME}@${TARGET_VERSION}..."
  INDEXED=0
  for i in $(seq 1 18); do
    if npm view "${PKG_NAME}@${TARGET_VERSION}" version --registry="$REGISTRY" >/dev/null 2>&1; then
      INDEXED=1
      break
    fi
    sleep 10
  done
  if [ "$INDEXED" -eq 1 ]; then
    info "将 $PROFILE_DIR 中的 ${PKG_NAME} 切换为 npm registry 包名安装..."
    pnpm --dir "$PROFILE_DIR" add "${PKG_NAME}@${TARGET_VERSION}" --registry="$REGISTRY"
    ok "桌面端已切换为 ${PKG_NAME}@${TARGET_VERSION}（重启 DeepSeek Harness 或刷新插件页生效）"
  else
    warn "等待 3 分钟后仍未从 ${REGISTRY} 查到 ${PKG_NAME}@${TARGET_VERSION}，请稍后手动执行："
    printf '  pnpm --dir "%s" add "%s@%s" --registry="%s"\n' "$PROFILE_DIR" "$PKG_NAME" "$TARGET_VERSION" "$REGISTRY"
  fi
else
  printf '\n切换/升级桌面端命令：\n'
  printf '  pnpm --dir "%s" add "%s@%s" --registry="%s"\n' "$PROFILE_DIR" "$PKG_NAME" "$TARGET_VERSION" "$REGISTRY"
fi

if [ "$BUMPED" -eq 1 ]; then
  printf '\n提醒：已自动更新 package.json 至 %s（未自动提交），请记得：\n' "$TARGET_VERSION"
  printf '  git add package.json && git commit -m "chore: release v%s" && git push\n' "$TARGET_VERSION"
fi
