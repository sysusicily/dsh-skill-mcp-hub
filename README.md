<div align="center">
  <img src="./icon.svg" alt="Capability Hub Logo" width="72" height="72" />
  <h1>Capability Hub (<code>dsh-skill-mcp-hub</code>)</h1>
  <p><strong>Visual MCP &amp; Skill manager for DeepSeek Harness — auto-scans 23+ local AI agents with 1-click non-destructive import, masked secrets, and 5-second undo.</strong></p>

  <p>
    <a href="#-quick-start"><strong>Quick Start</strong></a> ·
    <a href="./README_CN.md">简体中文</a> ·
    <a href="https://github.com/sysusicily/dsh-skill-mcp-hub/issues">Report Bug</a> ·
    <a href="https://github.com/sysusicily/dsh-skill-mcp-hub/discussions">Discussions</a>
  </p>

  <p>
    <a href="https://github.com/sysusicily/dsh-skill-mcp-hub/stargazers"><img src="https://img.shields.io/github/stars/sysusicily/dsh-skill-mcp-hub?style=flat-square" alt="Stars" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-11654f?style=flat-square" alt="License: Apache-2.0" /></a>
    <a href="https://www.npmjs.com/package/@sysusicily/dsh-skill-mcp-hub"><img src="https://img.shields.io/npm/v/@sysusicily/dsh-skill-mcp-hub?style=flat-square&color=0f8a6c" alt="npm version" /></a>
    <img src="https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.5-3b5bdb?style=flat-square" alt="DSH >= 0.2.2-rc.5" />
    <img src="https://img.shields.io/badge/Agents_Scanned-23%2B-7c3aed?style=flat-square" alt="23+ Agents Scanned" />
  </p>
</div>

<div align="center">
  <img src="./assets/screenshots/en/01-dsh-capabilities.png" alt="Capability Hub — DSH MCP & Skill Overview" width="100%" />
</div>

---

## ✨ Why Capability Hub?

Already set up MCP servers and Skills in Claude Code, Cursor, Codex, WorkBuddy, or Antigravity—and hate hand-copying JSON/TOML files into **DeepSeek Harness (DSH)**? **Capability Hub (`dsh-skill-mcp-hub`)** solves this by:

- 🔍 **Auto-Scanning 23+ Local AI Agents**: Read-only discovery of MCP configs and Skill directories across 23 other local agents, surfacing a smart **To Import** diff of everything missing from DSH.
- ⚡ **1-Click Non-Destructive Import**: Import single items or batch-import everything into DSH without mutating your other agents' config files; credentials are safely stored as placeholders.
- 📦 **Install from Any Format**: Paste raw **JSON / JSONC / TOML** MCP snippets, import from discovered agents, or install Skills from a local directory, single file, Git URL, `zip`/`tar.gz`/`tgz`/`tar` archive, or the bundled catalog (4 MCPs + 3 Skills).
- 🛡️ **5-Second Undo, Trash & Masked Export**: Toggle, restart, uninstall, or batch-install with a 5-second Undo toast, sidebar Activity Log, soft-delete Trash, and credential-masked list exports.

```mermaid
flowchart LR
    EXT["23+ Local AI Agents<br/>Claude Code · Cursor · Codex · WorkBuddy<br/>Antigravity · Gemini · Qwen · Cline..."] -- "Read-only scan" --> HUB["Capability Hub in DSH<br/>To-Import Diff · Search · Masked Secrets · Undo (5s)"]
    SRC["Install Sources<br/>JSON/JSONC/TOML · Git · zip/tgz<br/>Local Folder/File · Built-in Catalog"] --> HUB
    HUB -- "1-Click Copy (Originals Untouched)" --> DSH["Active DSH Profile<br/>Enable · Disable · Restart · Export Masked"]
```

---

## 📸 Screenshots

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/screenshots/en/02-other-agents.png" alt="Auto-Discovered Local AI Agents" width="100%" />
      <p align="center"><sub><strong>23+ Local AI Agents Scanned</strong> — inspect MCP configs &amp; Skill directories across Claude Code, Cursor, Codex, WorkBuddy, Antigravity &amp; more</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/screenshots/en/03-to-import.png" alt="Smart To Import Diff & 1-Click Batch Import" width="100%" />
      <p align="center"><sub><strong>Smart "To Import" Diff</strong> — highlights capabilities present in other agents but missing in DSH with 1-click batch import</sub></p>
    </td>
  </tr>
</table>

<div align="center">
  <img src="./assets/screenshots/en/04-install-sources.png" alt="Multi-Format Install Modal" width="100%" />
  <p><sub><strong>Install from Anywhere</strong> — paste JSON/JSONC/TOML snippets, import from discovered agents, or install from local folder, Git URL, zip/tar archive &amp; built-in catalog</sub></p>
</div>

---

## 📊 Comparison

| Capability | Capability Hub | Hand-Editing JSON / TOML | Per-Agent Silo Settings |
| :--- | :---: | :---: | :---: |
| **Auto-Discovers 23+ Local AI Agents** | ✅ Unified scan + "To Import" diff | ❌ Dig through 20+ dotfiles | ❌ Blind to other tools |
| **1-Click Batch Import (Non-Destructive)** | ✅ Copies into DSH; originals untouched | ❌ Manual copy & syntax errors | ❌ Re-enter every server |
| **Secret Safety (Placeholders & Masked Export)** | ✅ Placeholders + masked exports | ❌ Easy to leak plaintext keys | ⚠️ Plaintext configs |
| **Multi-Format Install (JSON/JSONC/TOML/Git/Archive)** | ✅ Paste snippets, Git, `.zip`/`.tgz`, folders | ❌ Strict single schema | ⚠️ Limited formats |
| **5-Second Undo, Trash & Activity Log** | ✅ Recover accidental ops instantly | ❌ Gone once deleted | ❌ No rollback |
| **Cross-Version DSH Compatibility** | ✅ Auto-adapts `0.2.2-rc.5` → `0.4.0+` | ⚠️ Breaks on schema changes | — |

---

## 🚀 Quick Start

> **New to DeepSeek Harness?** Start Web with `npx @deepseek-ai/dsh web` (Node.js ≥ 20). Always install via `dsh plugin add` (not `pnpm add`). Quit DSH Desktop before modifying `--profile desktop`.

### Option 1: Install from npm (Recommended — supports version list & updates in DSH UI)
```bash
# 1. Install by package name into DeepSeek Harness
dsh plugin --profile web add @sysusicily/dsh-skill-mcp-hub

# 2. Launch DSH Web (or restart DSH Desktop)
dsh web
```
Open **Capability Hub (Skill / MCP)** in the left sidebar to scan your machine and import missing capabilities in 1 click.

### Option 2: Direct GitHub Install (prebuilt `lib/` included)
```bash
dsh plugin --profile web add github:sysusicily/dsh-skill-mcp-hub
```

### Option 3: Zero-CLI Install via DSH UI
1. Open **Plugins → Add Plugin** in the DSH left sidebar.
2. Search/enter `@sysusicily/dsh-skill-mcp-hub` (or paste `https://github.com/sysusicily/dsh-skill-mcp-hub`) and click **Install**.
3. Open **Capability Hub (Skill / MCP)** in the left sidebar.

### Option 4: From Source (Local Development)
```bash
git clone https://github.com/sysusicily/dsh-skill-mcp-hub.git
cd dsh-skill-mcp-hub
pnpm install && pnpm run build
dsh plugin --profile web add '@sysusicily/dsh-skill-mcp-hub@link:'"$(pwd)"
```

---

## 🔍 23+ Discovered Local AI Agents

Read-only MCP config discovery + Skill discovery (also supports safely uninstalling user-installed external skills while protecting built-in & DSH Bundled skills) across:

> **Claude Code** · **Cursor** · **CodeBuddy CLI** · **WorkBuddy** · **Codex CLI** · **OpenCode** · **Antigravity** · **Gemini** · **OpenClaw** · **GitHub Copilot CLI** · **Kiro** · **Factory Droid** · **Cline CLI** · **Crush** · **Amp** · **Junie** · **Grok Build** · **Mistral Vibe** · **Kilo Code** · **Qwen Code** · **Kimi Code** · **Trae** · **Qoder**

---

## 🏗️ Architecture & Host Compatibility

Automatically adapts across `engines.dsh: >=0.2.2-rc.5`: uses `mcp-manager`'s `servers` map on `0.2.2-rc.5`, per-server rows (`insert` / `editRow` / `remove`) on `0.2.3+`, and adapts `remote:capabilityHub` (`0.4.0+`) vs `remote.capabilityHub` (`0.2.x` / `0.3.x`). Package name is scoped (`@sysusicily/dsh-skill-mcp-hub`) to avoid colliding with unscoped packages in the same profile.

<details>
<summary><strong>🛠️ Project Structure, Local Dev, Uninstall & Publishing</strong></summary>

```text
dsh-skill-mcp-hub/
├── src/
│   ├── shared/   # Types, JSON/JSONC/TOML parsers, filters, status & credential redaction
│   ├── host/     # DSH MCP/Skill adapters, 23-agent interop/ scanners, multi-source installer, undo/trash/activity
│   └── shell/    # React Capability Hub UI (App, Toolbar, SkillDoc, card/list views)
├── catalog/      # Bundled MCP & Skill catalog (catalog.json + skills/)
├── tests/        # Vitest unit, interop, install, trash & UI component tests
└── scripts/      # publish-npm.sh, submit-market.sh
```

```bash
# Development & build (commit updated lib/ after src/ changes)
pnpm test && pnpm run build

# Inside deepseek-harness monorepo (use pnpm dsh from repo root)
pnpm dsh plugin --profile web add '@sysusicily/dsh-skill-mcp-hub@link:/path/to/dsh-skill-mcp-hub'
pnpm dsh plugin --profile web install && pnpm dsh web --profile web

# Uninstall (quit running app first; optional manual cleanup: $DSH_HOME/capability-hub/)
dsh plugin --profile <profile> remove @sysusicily/dsh-skill-mcp-hub

# Publish to npm (auto-bumps patch version, typechecks, tests, builds, and publishes)
./scripts/publish-npm.sh

# Submit to dsh-market (requires gh auth login & committed lib/)
./scripts/submit-market.sh --dry-run
./scripts/submit-market.sh
```

</details>

---

## 🗺️ Roadmap

- [x] Full DSH MCP & Skill lifecycle (enable, disable, restart, uninstall, batch-install, 5s undo)
- [x] Auto-discovery across 23+ local AI agents with 1-click non-destructive import
- [x] Multi-format installer (JSON / JSONC / TOML, Git, zip/tar archives, bundled catalog)
- [ ] Sync presets & shareable team capability bundles
- [ ] Live MCP health check & tool-schema preview in detail drawer

See the [open issues](https://github.com/sysusicily/dsh-skill-mcp-hub/issues) for a full list of proposed features and known issues.

---

## 🤝 Contributing

Contributions are welcome and greatly appreciated!

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/amazing-feature`)
3. Run `pnpm test && pnpm run build` (commit updated `lib/` with source edits)
4. Commit your changes (`git commit -m 'feat: add amazing feature'`)
5. Push to the branch (`git push origin feat/amazing-feature`) and open a Pull Request

---

## 📄 License

Distributed under the [Apache License 2.0](./LICENSE).

---

<div align="center">
  If <strong>Capability Hub</strong> saves you from hand-editing MCP configs, please consider giving it a ⭐️ on GitHub!
</div>
