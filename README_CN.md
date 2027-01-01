<div align="center">
  <img src="./icon.svg" alt="能力中心 Logo" width="72" height="72" />
  <h1>能力中心 · Skill / MCP (<code>dsh-skill-mcp-hub</code>)</h1>
  <p><strong>DeepSeek Harness 的 MCP 与 Skill 可视化管理页 —— 自动扫描本机 23+ 款 AI Agent 的已有能力，支持一键无损引入、凭据占位脱敏与 5 秒撤销。</strong></p>

  <p>
    <a href="#-快速开始"><strong>快速开始</strong></a> ·
    <a href="./README.md">English</a> ·
    <a href="https://github.com/sysusicily/dsh-skill-mcp-hub/issues">反馈 Bug</a> ·
    <a href="https://github.com/sysusicily/dsh-skill-mcp-hub/discussions">社区讨论</a>
  </p>

  <p>
    <a href="https://github.com/sysusicily/dsh-skill-mcp-hub/stargazers"><img src="https://img.shields.io/github/stars/sysusicily/dsh-skill-mcp-hub?style=flat-square" alt="Stars" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-11654f?style=flat-square" alt="License: Apache-2.0" /></a>
    <a href="https://www.npmjs.com/package/@sysusicily/dsh-skill-mcp-hub"><img src="https://img.shields.io/npm/v/@sysusicily/dsh-skill-mcp-hub?style=flat-square&color=0f8a6c" alt="npm version" /></a>
    <img src="https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.5-3b5bdb?style=flat-square" alt="DSH >= 0.2.2-rc.5" />
    <img src="https://img.shields.io/badge/覆盖本机_Agent-23%2B-7c3aed?style=flat-square" alt="覆盖 23+ 本机 Agent" />
  </p>
</div>

<div align="center">
  <img src="./assets/screenshots/zh/01-dsh-capabilities.png" alt="能力中心 — DSH MCP 与 Skill 统一管理总览" width="100%" />
</div>

---

## ✨ 为什么选择能力中心？

在 Claude Code、Cursor、Codex、WorkBuddy 或 Antigravity 里已经配好了一堆 MCP 和 Skill，切到 **DeepSeek Harness (`dsh`)** 还要手抄 JSON/TOML？**能力中心 (`dsh-skill-mcp-hub`)** 把这些重复劳动缩成一次点击：

- 🔍 **自动扫描 23+ 款本地 AI Agent**：只读发现本机 23 款其他 Agent 的 MCP 配置与 Skill 目录，自动算出 **「待引入」** 差集列表。
- ⚡ **一键无损引入（不改原文件）**：逐项或一次性将缺失能力复制到 DSH 当前 profile，原 Agent 配置保持原样，敏感凭据以占位符安全落盘。
- 📦 **全格式多渠道安装**：直接粘贴 **JSON / JSONC / TOML** MCP 片段、从本机发现引入，或通过本地目录、单文件、Git 地址、`zip`/`tar.gz`/`tgz`/`tar` 压缩包及随包内置精选索引（4 个 MCP + 3 个 Skill）安装。
- 🛡️ **5 秒撤销、回收站与脱敏导出**：启停、重启、卸载与批量安装均支持 **5 秒撤销**；停用 Skill 不删原文件；导出列表自动掩码凭据，侧栏随时回看操作记录与回收站。

```mermaid
flowchart LR
    EXT["本机 23+ 款 AI Agent<br/>Claude Code · Cursor · Codex · WorkBuddy<br/>Antigravity · Gemini · 千问 · Cline..."] -- "只读扫描发现" --> HUB["DSH 能力中心 (Skill / MCP)<br/>待引入差集 · 检索筛选 · 凭据脱敏 · 5秒撤销"]
    SRC["多渠道安装<br/>JSON/JSONC/TOML · Git · zip/tgz<br/>本地目录/单文件 · 内置精选索引"] --> HUB
    HUB -- "一键复制引入（原配置零修改）" --> DSH["当前 DSH Profile<br/>启用 · 停用 · 重启 · 脱敏导出"]
```

---

## 📸 界面预览

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/screenshots/zh/02-other-agents.png" alt="自动发现本机 23+ 款 AI Agent 能力" width="100%" />
      <p align="center"><sub><strong>其它 Agent 自动扫描</strong> —— 统一只读查看本机 Claude Code、Cursor、Codex、WorkBuddy、Antigravity 等 23+ 款工具的 MCP 与 Skill</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/screenshots/zh/03-to-import.png" alt="待引入差集视图与一键引入全部" width="100%" />
      <p align="center"><sub><strong>「待引入」差异视图</strong> —— 自动筛出其它 Agent 已有但 DSH 尚未安装的能力，支持逐项或一键全部无损引入</sub></p>
    </td>
  </tr>
</table>

<div align="center">
  <img src="./assets/screenshots/zh/04-install-sources.png" alt="多渠道安装能力弹窗" width="100%" />
  <p><sub><strong>全渠道安装弹窗</strong> —— 支持本地目录 / Git / 压缩包、粘贴 JSON/JSONC/TOML 配置、本机发现引入与内置精选索引</sub></p>
</div>

---

## 📊 方案对比

| 能力维度 | 能力中心 | 手改 JSON / TOML 配置文件 | 各家 Agent 独立设置 |
| :--- | :---: | :---: | :---: |
| **自动发现 23+ 款本地 AI Agent** | ✅ 统一扫描 + 「待引入」差集 | ❌ 翻找 20 多个隐藏目录 | ❌ 各自孤岛互不相通 |
| **一键批量引入（不破坏原配置）** | ✅ DSH 内建副本，原文件不动 | ❌ 手动粘贴易写错语法 | ❌ 每个工具重复配一遍 |
| **凭据安全（占位符 + 脱敏导出）** | ✅ 占位符落盘 + 掩码导出 | ❌ 明文复制极易泄露密钥 | ⚠️ 多为明文配置 |
| **多格式安装（JSON/JSONC/TOML/Git/包）** | ✅ 粘贴片段、Git、`.zip`/`.tgz`、目录 | ❌ 仅支持单一严格格式 | ⚠️ 入口单一 |
| **5 秒撤销、回收站与操作记录** | ✅ 误删/批量误装 5 秒内撤回 | ❌ 删错即丢失 | ❌ 无操作审计 |
| **跨版本 DSH 自动适配** | ✅ 兼容 `0.2.2-rc.5` 至 `0.4.0+` | ⚠️ 升级格式易失效 | — |

---

## 🚀 快速开始

> **还没装 DeepSeek Harness？** 在 Node.js ≥ 20 下运行 `npx @deepseek-ai/dsh web` 启动 Web 工作台。请务必用 `dsh plugin add` 安装（`pnpm add` 不会启用插件）。修改 Desktop 插件前请先退出桌面端应用。

### 方式 1：npm 包名直装（推荐，支持在 DSH 插件页查看版本与更新）
```bash
# 1. 按包名安装到 DeepSeek Harness
dsh plugin --profile web add @sysusicily/dsh-skill-mcp-hub

# 2. 启动 DSH Web（桌面端请重启 App）
dsh web
```
点击左侧栏 **「能力中心「Skill / MCP」」**，即可扫描本机其他 Agent 并一键引入缺失能力。

### 方式 2：GitHub 直装（仓库已含预构建 `lib/`）
```bash
dsh plugin --profile web add github:sysusicily/dsh-skill-mcp-hub
```

### 方式 3：DSH 图形界面零命令行安装
1. 在 DSH 左侧栏点击 **插件 → 添加插件**。
2. 输入 `@sysusicily/dsh-skill-mcp-hub`（或粘贴 `https://github.com/sysusicily/dsh-skill-mcp-hub`）并点击 **安装**。
3. 在左侧栏打开 **能力中心「Skill / MCP」**。

### 方式 4：从源码本地联调
```bash
git clone https://github.com/sysusicily/dsh-skill-mcp-hub.git
cd dsh-skill-mcp-hub
pnpm install && pnpm run build
dsh plugin --profile web add '@sysusicily/dsh-skill-mcp-hub@link:'"$(pwd)"
```

---

## 🔍 已支持发现的 23+ 款本地 AI Agent

自动只读发现 MCP 配置与 Skill 目录（并支持安全卸载其他 Agent 中用户自行安装的 Skill，自动保护内置与 DSH Bundled Skill）：

> **Claude Code** · **Cursor** · **CodeBuddy CLI** · **WorkBuddy** · **Codex CLI** · **OpenCode** · **Antigravity** · **Gemini** · **OpenClaw** · **GitHub Copilot CLI** · **Kiro** · **Factory Droid** · **Cline CLI** · **Crush** · **Amp** · **Junie** · **Grok Build** · **Mistral Vibe** · **Kilo Code** · **Qwen Code** · **Kimi Code** · **Trae** · **Qoder**

---

## 🏗️ 架构与多版本兼容

声明的宿主范围为 `engines.dsh: >=0.2.2-rc.5`：自动识别 `0.2.2-rc.5`（`mcp-manager` `servers` 字典）与 `0.2.3+`（按服务拆分的 `insert` / `editRow` / `remove` 配置行），网页端自动兼容 `remote:capabilityHub`（`0.4.0+`）与 `remote.capabilityHub`（`0.2.x` / `0.3.x`）。包名使用 scope `@sysusicily/dsh-skill-mcp-hub` 以避免同 profile 命名冲突。

<details>
<summary><strong>🛠️ 目录结构、本地开发、卸载与推送到 dsh-market</strong></summary>

```text
dsh-skill-mcp-hub/
├── src/
│   ├── shared/   # 类型、JSON/JSONC/TOML 解析、筛选、状态与凭据脱敏
│   ├── host/     # DSH MCP/Skill 适配、23 款 Agent interop/ 扫描器、多渠道安装、撤销/回收站/操作日志
│   └── shell/    # React 能力中心界面（App、Toolbar、SkillDoc、卡片/列表视图）
├── catalog/      # 内置精选 MCP & Skill 索引（catalog.json + skills/）
├── tests/        # Vitest 单元测试、跨工具扫描、安装、回收站与 UI 测试
└── scripts/      # publish-npm.sh, submit-market.sh
```

```bash
# 本地开发与构建（改完源码须重新 build 并提交 lib/）
pnpm test && pnpm run build

# 在 deepseek-harness 源码仓库内联调（根目录统一用 pnpm dsh）
pnpm dsh plugin --profile web add '@sysusicily/dsh-skill-mcp-hub@link:/path/to/dsh-skill-mcp-hub'
pnpm dsh plugin --profile web install && pnpm dsh web --profile web

# 卸载（先退出运行中的 App；如需彻底清理可手动删 $DSH_HOME/capability-hub/）
dsh plugin --profile <profile> remove @sysusicily/dsh-skill-mcp-hub

# 一键发布到 npm（自动递增 patch 版本、类型检查、测试、构建并推送）
./scripts/publish-npm.sh

# 推送到 dsh-market（前置 gh auth login 并推送 lib/）
./scripts/submit-market.sh --dry-run
./scripts/submit-market.sh
```

</details>

---

## 🗺️ 路线图

- [x] DSH MCP 与 Skill 全生命周期管理（启停、重启、卸载、批量安装、5 秒撤销）
- [x] 自动发现本机 23+ 款 AI Agent 并支持一键无损引入
- [x] 多格式安装（JSON / JSONC / TOML、Git、zip/tar 压缩包、内置精选索引）
- [ ] 可分享的团队能力配置包（一键导出/导入预设）
- [ ] MCP 在线健康探测与工具 Schema 详情预览

查看 [open issues](https://github.com/sysusicily/dsh-skill-mcp-hub/issues) 了解完整需求列表与讨论。

---

## 🤝 参与贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feat/amazing-feature`)
3. 运行 `pnpm test && pnpm run build`（同步提交更新后的 `lib/`）
4. 提交改动 (`git commit -m 'feat: add amazing feature'`)
5. 推送分支 (`git push origin feat/amazing-feature`) 并提 PR

---

## 📄 开源协议

本项目基于 [Apache License 2.0](./LICENSE) 开源。

---

<div align="center">
  如果 <strong>能力中心</strong> 帮你省去了手改 MCP 配置的麻烦，欢迎点一颗 ⭐️ Star 支持一下！
</div>
