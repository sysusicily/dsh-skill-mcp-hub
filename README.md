# dsh-skill-mcp-hub

DeepSeek Harness 的 MCP 与 Skill 管理页。在左侧栏打开「能力中心「Skill / MCP」」。

- **DSH 能力**：查看当前 profile 的 MCP 服务器和 Skill，包括工具数量、连接状态和更新时间。可以启用、停用、重启、卸载，也可以批量安装；卸载和批量安装可以在 5 秒内撤销。停用 Skill 后，原来的文件仍留在原处。
- **其它 Agent**：只读查看本机已安装的 Claude Code、Cursor、CodeBuddy CLI、WorkBuddy、Codex CLI、OpenCode、Antigravity、Gemini、OpenClaw、GitHub Copilot CLI、Kiro、Factory Droid、Cline CLI、Crush、Amp、Junie、Grok Build、Mistral Vibe、Kilo Code、Qwen Code、Kimi Code、Trae、Qoder 的 MCP 配置和 Skill 目录。
- **待引入**：列出其它 Agent 已有、DSH 还没有的能力，可逐项或一次性引入。引入会在 DSH 里建立副本，原来的配置保持原样；凭据以占位符保存。
- **安装**：粘贴 MCP 配置（JSON、JSONC、TOML），从本机发现的能力引入，或用本地目录、单个 Skill 文件、Git 地址、zip / tar.gz / tgz / tar 压缩包安装 Skill，也可以从随包的内置索引选择。
- **查找与导出**：搜索能力、工具和来源，按类型和状态筛选，切换列表或卡片，并打开详情。导出当前列表时，凭据显示为掩码。侧栏还可以查看操作记录和回收站。

## 安装

从 GitHub 直装，装的就是仓库里已构建的 `lib/`，不用再 build：

```bash
dsh plugin --profile <profile> add github:sysusicily/dsh-skill-mcp-hub
dsh web
```

本机源码或打过包时也可以用路径 / `.tgz`：

```bash
dsh plugin --profile web add '@sysusicily/dsh-skill-mcp-hub@link:/path/to/dsh-skill-mcp-hub'   # 路径
dsh plugin --profile web add ./sysusicily-dsh-skill-mcp-hub-<version>.tgz                      # pnpm pack 生成
```

声明的宿主范围是 `engines.dsh`：`>=0.2.2-rc.5`。官方 App `0.2.2-rc.5` 把 MCP 写在 `mcp-manager` 的 `servers` 字典里；`0.2.3` 起才有按服务拆开的配置行（`insert` / `editRow` / `remove`）。插件看宿主有没有这些方法，有就写配置行，没有就改字典；网页端按宿主版本自动适配 `remote:capabilityHub`（`0.4.0+`）与 `remote.capabilityHub`（`0.2.x` / `0.3.x`）。Skill 发现、凭据占位和侧栏入口各版本共用同一套接口。

**从 deepseek-harness 仓库跑（本地开发）时一律用 `pnpm dsh`。** `dsh` 不在 PATH 上，它只是 `@deepseek-ai/dsh` 包提供的 bin；仓库里用 `pnpm dsh` 走 `apps/cli` 源码，版本跟着仓库走，落在上面的范围内即可。所有命令都要在仓库根目录执行：

```bash
cd /path/to/deepseek-harness
pnpm dsh plugin --profile web add '@sysusicily/dsh-skill-mcp-hub@link:/path/to/dsh-skill-mcp-hub'
pnpm dsh plugin --profile web install   # 之后同步依赖
pnpm dsh web --profile web
```

`pnpm add` 只装进 `node_modules`，不会启用宿主插件层，必须用 `dsh plugin add`。`lib/` 随仓库提交：改完源码要 `pnpm run build` 并把 `lib/` 一起提交，否则直装拿到的是旧产物。

包名用 scope 名而不是 `dsh-skill-mcp-hub`，是为了不和 npm 上同名的第三方插件在同一个 profile 里撞依赖。

## 卸载

```bash
dsh plugin --profile <profile> remove @sysusicily/dsh-skill-mcp-hub
```

仓库内开发时同样换成 `pnpm dsh plugin --profile web remove @sysusicily/dsh-skill-mcp-hub`。

应用在跑时先完全退出（profile 有写锁）；`DSH_HOME` 要与安装时一致。`remove` 不删 `$DSH_HOME/capability-hub/`（`disabled.json`、`skill-trash/`），需要一并清掉时手动删该目录。

## 推送到 dsh-market

dsh-market 本身不收条目，目录来自 [awesome-dsh-plugin/awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)：一个插件一个 YAML（`data/plugins/sysusicily__dsh-skill-mcp-hub.yml`），合并后通常一天内自动收录，不要求先发 npm。

```bash
./scripts/submit-market.sh --dry-run   # 检查清单并打印条目，不碰远端
./scripts/submit-market.sh             # fork → 写条目 → 推送 → 开 PR
./scripts/submit-market.sh -y          # 跳过确认
```

前置：`gh auth login`；先 `pnpm run build`，把 `lib/` 提交并推送，评审看的是 GitHub 上的 `main`。脚本会核对 `dsh.bundle`、仓库创建满 1 天、`dsh-plugin` topic，缺 topic 时自动补。

## 开发

```bash
pnpm install
pnpm test
pnpm run build   # tsc 声明 → lib/；tsdown 打包网页端 lib/client/index.js
```


