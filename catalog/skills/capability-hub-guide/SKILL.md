---
name: capability-hub-guide
description: 使用能力中心查看、引入、启停与卸载 DSH 的 MCP 和 Skill；其它 Agent 只读展示。
---

# 能力中心使用指南

能力中心挂载在 DSH 左侧栏的“能力中心「Skill / MCP」”入口，并在主区域打开整页管理界面。

## 可以做

- 查看 DSH 已安装的 MCP 服务器与 Skill，以及其它 Agent 中只读发现的能力。
- 安装时先选 MCP 或 Skill：MCP 走“粘贴配置”“本机发现”“内置索引”，Skill 走“本地 / 压缩包”“本机发现”“内置索引”，都只安装到 DSH。压缩包支持 zip、tar.gz、tgz 与 tar。
- 启停、重启、卸载 DSH 中的能力，并在 5 秒内撤销。
- 打开详情抽屉查看真实连接状态、工具清单、定义与安装范围。

## 边界

- 所有写入只发生在 DSH 的 profile 与 `$DSH_HOME/skills`。
- 其它 Agent（Claude Code、Cursor、CodeBuddy、WorkBuddy、Codex、OpenCode、Antigravity、Gemini、OpenClaw、GitHub Copilot CLI、Kiro、Factory Droid、Cline CLI、Crush、Amp、Junie、Grok Build、Mistral Vibe、Kilo Code、Qwen Code、Kimi Code、Trae、Qoder）的配置只读。
- 敏感值在页面与导出中始终显示为掩码或 `${credential:REF}` 占位符。
