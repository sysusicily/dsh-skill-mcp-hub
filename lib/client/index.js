window.__ModuleLoader__.load({
	id: "@sysusicily/dsh-skill-mcp-hub",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		let react_dom = require("react-dom");
		//#region src/shell/icons.tsx
		const PATHS = {
			hub: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "3"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 2v7M12 15v7M2 12h7M15 12h7M4.9 4.9l5 5M14.1 14.1l5 5M19.1 4.9l-5 5M9.9 14.1l-5 5" })] }),
			terminal: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
				x: "3",
				y: "4",
				width: "18",
				height: "16",
				rx: "2"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m7 9 3 3-3 3M13 15h4" })] }),
			grid: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "3",
					width: "7",
					height: "7",
					rx: "1.5"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "14",
					y: "3",
					width: "7",
					height: "7",
					rx: "1.5"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "14",
					width: "7",
					height: "7",
					rx: "1.5"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "14",
					y: "14",
					width: "7",
					height: "7",
					rx: "1.5"
				})
			] }),
			bridge: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 7h9a4 4 0 0 1 0 8h-2M20 17h-9a4 4 0 0 1 0-8h2" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m7 4-3 3 3 3M17 20l3-3-3-3" })] }),
			search: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
				cx: "11",
				cy: "11",
				r: "7"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m20 20-3.5-3.5" })] }),
			plus: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 5v14M5 12h14" }),
			close: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m6 6 12 12M18 6 6 18" }),
			down: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m9 18 6-6-6-6" }),
			refresh: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6" }),
			trash: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" }),
			power: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 3v9M6.2 6.2a8 8 0 1 0 11.6 0" }),
			copy: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
				x: "9",
				y: "9",
				width: "11",
				height: "11",
				rx: "2"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5 15V5a2 2 0 0 1 2-2h8" })] }),
			bolt: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m13 2-9 11h7l-1 9 9-11h-7l1-9Z" }),
			info: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 11v5M12 8h.01" })] }),
			alert: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 3 2.5 20h19L12 3Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 9v5M12 17h.01" })] }),
			clip: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9 4h9a3 3 0 0 1 3 3v13H6V7a3 3 0 0 1 3-3Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9 4v5a3 3 0 0 0 6 0V4" })] }),
			folder: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10H3V7Z" }),
			check: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m5 13 4 4L19 7" }),
			undo: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 8h10a6 6 0 0 1 0 12h-3M4 8l4-4M4 8l4 4" }),
			list: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" }),
			card: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "4",
					width: "8",
					height: "7",
					rx: "1"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "13",
					y: "4",
					width: "8",
					height: "7",
					rx: "1"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "13",
					width: "8",
					height: "7",
					rx: "1"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "13",
					y: "13",
					width: "8",
					height: "7",
					rx: "1"
				})
			] }),
			export: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 3v12m0-12-4 4m4-4 4 4M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" }),
			clock: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 7v5l3 2" })] }),
			shield: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m9 12 2 2 4-4" })] }),
			spark: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" })] })
		};
		/**
		* One prototype glyph.
		* @param props - glyph, edge length and extra class.
		* @returns an inline SVG.
		*/
		function Icon({ name, size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: className === void 0 ? "ch-i" : `ch-i ${className}`,
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.7,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: PATHS[name]
			});
		}
		/**
		* Sidebar entry glyph: the Hub mark the prototype uses in its brand block.
		* @param props - optional size and class from the rendered slot.
		* @returns the icon.
		*/
		function CapabilityHubIcon({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
				name: "hub",
				size,
				...className === void 0 ? {} : { className }
			});
		}
		//#endregion
		//#region src/shared/status.ts
		/** Chinese label for a status, matching the prototype's vocabulary. */
		const STATUS_LABEL = {
			connected: "已连接",
			connecting: "连接中",
			reconnecting: "重连中",
			"waiting-auth": "待授权",
			"waiting-credential": "待凭据",
			failed: "连接失败",
			disabled: "已停用",
			enabled: "已启用",
			configured: "已配置"
		};
		/** Badge class for a status (`ok` / `warn` / `bad` / `off` / `info`). */
		const STATUS_TONE = {
			connected: "ok",
			connecting: "info",
			reconnecting: "warn",
			"waiting-auth": "warn",
			"waiting-credential": "warn",
			failed: "bad",
			disabled: "off",
			enabled: "ok",
			configured: "info"
		};
		/**
		* Whether a status counts as a problem for the "需要处理" card.
		* @param status - capability status.
		* @returns true for failures and pending credentials/authorization.
		*/
		function needsAttention(status) {
			return status === "failed" || status === "waiting-auth" || status === "waiting-credential";
		}
		//#endregion
		//#region src/shared/filter.ts
		/**
		* View filtering, sorting and statistics. The Client calls these pure functions
		* so every rule is testable without a browser.
		*/
		/**
		* Classify one DSH skill the way `dsh-tool-skill` builds `<available_skills>`:
		* enabled and model-invocable. A preset that still publishes a masked skill
		* stays listed. Skills that are not installed in DSH are not catalog entries.
		* @param item - capability.
		* @returns the catalog note, or undefined for MCP and third-party-only skills.
		*/
		function skillCatalogNote(item) {
			if (item.kind !== "skill" || item.skill === void 0 || !item.installedScopes.includes("dsh")) return void 0;
			const stale = item.statusDetail?.includes("停用记录已失效") === true;
			if (item.skill.unenforced === true) return {
				listed: true,
				label: "停用未挡住",
				detail: "页面记为已停用，但 Agent preset 仍发布同名技能，模型目录里仍然有它。"
			};
			if (item.status === "disabled" && stale) return {
				listed: false,
				label: "来源已失效",
				detail: "停用记录指向的技能已经不在注册表里，不会进入模型目录。"
			};
			if (item.status === "disabled") return {
				listed: false,
				label: "已停用",
				detail: "停用掩码把模型调用关掉了，不会写入 <available_skills>。"
			};
			if (item.skill.modelInvocable === false) return {
				listed: false,
				label: "模型不可调用",
				detail: "frontmatter 写了 disable-model-invocation，只有用户输入 /名称 时才会把正文注入上下文。"
			};
			if (stale) return {
				listed: true,
				label: "停用未生效",
				detail: "停用记录没有挡住这项技能，模型目录里仍然有它。"
			};
			return { listed: true };
		}
		const SKILL_ORIGIN_RANK = {
			builtin: 0,
			agent: 1,
			global: 2
		};
		/** MCP rows this agent did not write: bundle/profile layers and inherited manager config. */
		const GLOBAL_MCP_SOURCES = /* @__PURE__ */ new Set(["profile-dsh", "dsh-config"]);
		/**
		* Whether a path sits in the home-level shared skill library.
		* `~/.agents/skills` is the directory DSH scans as `user-agents`; `~/.agents/skill`
		* is accepted as the same library. A project `.agents/skills` does not match.
		* @param path - skill file or directory.
		* @returns true for the user-global agents root.
		*/
		function isUserAgentsSkillPath(path) {
			if (path === void 0 || path.length === 0) return false;
			const normalized = path.replaceAll("\\", "/");
			return /^(?:~|(?:[A-Za-z]:)?\/(?:Users|home)\/[^/]+|\/root)\/\.agents\/skills?(?:\/|$)/.test(normalized);
		}
		/**
		* Classify one capability.
		* A skill is global when the registry marks it `user-agents` or its path is
		* under `~/.agents/skills`. Built-in skills and skills from the agent's own
		* roots (`~/.dsh/skills`, project `.dsh/skills`, project `.agents/skills`)
		* stay with the agent.
		* @param item - capability.
		* @returns which band the DSH page should put it in.
		*/
		function capabilityReach(item) {
			if (item.kind === "skill") {
				const source = item.skill?.source ?? item.source;
				const path = item.skill?.path ?? item.target;
				return source === "user-agents" || isUserAgentsSkillPath(path) ? "global" : "agent";
			}
			return GLOBAL_MCP_SOURCES.has(item.source) ? "global" : "agent";
		}
		/**
		* Split a filtered list into the agent band and the global band, preserving order.
		* @param items - already filtered and sorted.
		* @returns the two bands.
		*/
		function partitionReach(items) {
			const agent = [];
			const global = [];
			for (const item of items) if (capabilityReach(item) === "global") global.push(item);
			else agent.push(item);
			return {
				agent,
				global
			};
		}
		/** The skill copy the open view is classifying. */
		function skillCopy(item, view) {
			const fallback = {
				source: item.skill?.source ?? item.source,
				sourceLabel: item.sourceLabel,
				path: item.skill?.path ?? item.target
			};
			const places = item.skillPlaces;
			if (places === void 0 || places.length === 0 || view.scope === "other" && view.agent === "all") return fallback;
			const agent = view.scope === "other" ? view.agent : "dsh";
			const place = places.find((entry) => entry.agent === agent);
			if (place === void 0) return fallback;
			return {
				source: place.skill?.source ?? fallback.source,
				sourceLabel: place.sourceLabel,
				path: place.skill?.path ?? place.target
			};
		}
		/**
		* Which skill group this row belongs to in the open view.
		* A specific agent uses that agent's copy, so a built-in stays in 内置 even
		* when another agent has its own install of the same name.
		* @param item - capability. MCP rows are not skill groups; callers skip them.
		* @param view - sidebar scope and selected agent.
		* @returns `builtin`, `agent`, or `global`.
		*/
		function skillOrigin(item, view) {
			const copy = skillCopy(item, view);
			if (copy.source === "bundled" || copy.source === "builtin" || copy.sourceLabel.endsWith("· 内置") || copy.sourceLabel.includes("Bundled")) return "builtin";
			if (copy.source === "user-agents" || copy.sourceLabel === "全局" || copy.sourceLabel === "AGENTS · User" || isUserAgentsSkillPath(copy.path)) return "global";
			return "agent";
		}
		/**
		* Split skills into built-in, this agent, and global, preserving order.
		* @param items - already filtered. Non-skills are ignored.
		* @param view - sidebar scope and selected agent.
		* @returns the three groups.
		*/
		function partitionSkillOrigin(items, view) {
			const builtin = [];
			const agent = [];
			const global = [];
			for (const item of items) {
				if (item.kind !== "skill") continue;
				const origin = skillOrigin(item, view);
				if (origin === "builtin") builtin.push(item);
				else if (origin === "global") global.push(item);
				else agent.push(item);
			}
			return {
				builtin,
				agent,
				global
			};
		}
		/** Default filter state used by the page. */
		const DEFAULT_FILTER = {
			scope: "dsh",
			agent: "all",
			bridge: "missing",
			type: "skill",
			status: "all",
			query: "",
			sort: "default"
		};
		/**
		* Whether an item is installed outside DSH.
		* @param item - capability.
		* @returns true when at least one non-DSH agent installs it.
		*/
		function installedExternally(item) {
			return item.installedScopes.some((scope) => scope !== "dsh");
		}
		/**
		* Whether an item belongs to the open view.
		* @param item - capability.
		* @param view - scope and sub-filter.
		* @returns true when the item belongs.
		*/
		function inScope(item, view) {
			const inDsh = item.installedScopes.includes("dsh");
			const external = installedExternally(item);
			if (view.scope === "dsh") return inDsh;
			if (view.scope === "other") {
				if (!external) return false;
				return view.agent === "all" || item.installedScopes.includes(view.agent);
			}
			if (view.bridge === "missing") return !inDsh && external;
			if (view.bridge === "both") return inDsh && external;
			return inDsh && !external;
		}
		function haystack(item) {
			return [
				item.name,
				item.key,
				item.description,
				item.source,
				item.sourceLabel,
				item.target,
				...item.tools.map((tool) => `${tool.name} ${tool.description}`)
			].join(" ").toLowerCase();
		}
		/**
		* Apply the type, status and keyword filters, then sort.
		* @param items - every capability.
		* @param filter - current view state.
		* @returns the items the list should render.
		*/
		function visibleItems(items, filter) {
			const query = filter.query.trim().toLowerCase();
			const found = items.filter((item) => {
				if (!inScope(item, filter)) return false;
				if (item.kind !== filter.type) return false;
				if (filter.status !== "all" && item.status !== filter.status) return false;
				if (query.length > 0 && !haystack(item).includes(query)) return false;
				return true;
			});
			found.sort((left, right) => {
				if (filter.type === "skill") {
					const rank = SKILL_ORIGIN_RANK[skillOrigin(left, filter)] - SKILL_ORIGIN_RANK[skillOrigin(right, filter)];
					if (rank !== 0) return rank;
				}
				if (filter.sort === "name") return left.name.localeCompare(right.name, "zh-CN");
				if (filter.sort === "status") return STATUS_LABEL[left.status].localeCompare(STATUS_LABEL[right.status], "zh-CN");
				return 0;
			});
			return found;
		}
		/**
		* The status options offered for the selected type tab.
		* @param type - current type tab; there is no combined "all" tab.
		* @returns status values and their labels, starting with "all".
		*/
		function statusOptions(type) {
			if (type === "skill") return [
				{
					value: "all",
					label: "全部状态"
				},
				{
					value: "enabled",
					label: "已启用"
				},
				{
					value: "disabled",
					label: "已停用"
				}
			];
			return [
				{
					value: "all",
					label: "全部状态"
				},
				{
					value: "connected",
					label: "已连接"
				},
				{
					value: "waiting-auth",
					label: "待授权"
				},
				{
					value: "failed",
					label: "连接失败"
				},
				{
					value: "disabled",
					label: "已停用"
				}
			];
		}
		/**
		* Build the four statistics cards for the open view.
		* @param items - every capability.
		* @param view - scope and sub-filter.
		* @returns four cards in prototype order.
		*/
		function statsFor(items, view) {
			const scoped = items.filter((item) => inScope(item, view));
			const mcp = scoped.filter((item) => item.kind === "mcp");
			const skills = scoped.filter((item) => item.kind === "skill");
			const tools = mcp.reduce((total, item) => total + (item.toolCount ?? item.tools.length), 0);
			const enabled = skills.filter((item) => item.status === "enabled").length;
			const attention = scoped.filter((item) => needsAttention(item.status)).length;
			if (view.scope === "dsh") {
				const agentMcp = mcp.filter((item) => capabilityReach(item) === "agent");
				const globalMcp = mcp.length - agentMcp.length;
				const agentSkills = skills.filter((item) => capabilityReach(item) === "agent");
				const globalSkills = skills.length - agentSkills.length;
				const agentTools = agentMcp.reduce((total, item) => total + (item.toolCount ?? item.tools.length), 0);
				const agentConnected = agentMcp.filter((item) => item.status === "connected").length;
				const agentEnabled = agentSkills.filter((item) => item.status === "enabled").length;
				const listed = skills.filter((item) => skillCatalogNote(item)?.listed === true).length;
				const enabledText = globalSkills > 0 ? `${agentEnabled} 个已启用 · 另有 ${globalSkills} 个全局` : `${agentEnabled} 个已启用`;
				const percent = agentMcp.length === 0 ? 0 : Math.round(agentConnected / agentMcp.length * 100);
				return [
					{
						label: "MCP 服务器",
						value: agentMcp.length,
						sub: globalMcp > 0 ? `另有 ${globalMcp} 个全局服务` : `共 ${agentTools} 个工具可用`,
						tone: ""
					},
					{
						label: "连接正常",
						value: agentConnected,
						sub: globalMcp > 0 ? `${percent}% 已握手，全局服务另计` : `${percent}% 的 MCP 已握手`,
						tone: agentConnected === agentMcp.length ? "good" : "warn"
					},
					{
						label: "Skill",
						value: agentSkills.length + globalSkills,
						sub: `${enabledText} · ${listed} 个进入模型目录`,
						tone: ""
					},
					{
						label: "需要处理",
						value: attention,
						sub: attention === 0 ? "全部正常" : attention === 1 ? "1 项待处理" : "多项待处理",
						tone: attention === 0 ? "good" : "warn"
					}
				];
			}
			const external = scoped.filter((item) => item.status === "configured").length;
			const missing = scoped.filter((item) => !item.installedScopes.includes("dsh")).length;
			return [
				{
					label: "MCP 服务器",
					value: mcp.length,
					sub: `共 ${tools} 个工具已配置`,
					tone: ""
				},
				{
					label: "已配置",
					value: external,
					sub: "只读来源，不探测进程",
					tone: "good"
				},
				{
					label: "Skill",
					value: skills.length,
					sub: `${enabled} 个可调用`,
					tone: ""
				},
				{
					label: "待引入",
					value: missing,
					sub: missing === 0 ? "没有待引入的项" : missing === 1 ? "1 项可引入" : "多项可引入",
					tone: missing === 0 ? "good" : "warn"
				}
			];
		}
		//#endregion
		//#region src/shell/view.ts
		/** Deterministic avatar colour from a display name, matching the prototype hash. */
		function colorFor(name) {
			const colors = [
				"#3c6f8f",
				"#8a6a3d",
				"#5b6f9c",
				"#8a5377",
				"#467a63",
				"#a05a4e",
				"#6b6a92"
			];
			let hash = 0;
			for (let index = 0; index < name.length; index += 1) hash = hash * 31 + name.charCodeAt(index) >>> 0;
			return colors[hash % colors.length] ?? colors[0];
		}
		/** First character shown by the avatar tile. */
		function initialOf(name) {
			return (name.trim().charAt(0) || "?").toUpperCase();
		}
		/** Lookup map for the snapshot's agents. */
		function agentsById(snapshot) {
			return new Map((snapshot?.agents ?? []).map((agent) => [agent.id, agent]));
		}
		/** Human status label. */
		function statusLabel(item) {
			return STATUS_LABEL[item.status];
		}
		/** Badge tone class for a status. */
		function statusTone(item) {
			return STATUS_TONE[item.status];
		}
		/** Whether the capability is present in DSH. */
		function inDsh(item) {
			return item.installedScopes.includes("dsh");
		}
		/** The path this item shows when no per-agent copy was recorded. */
		function ownSkillPlace(item) {
			return {
				agent: item.owner,
				source: item.source,
				sourceLabel: item.sourceLabel,
				target: item.target,
				...item.skill === void 0 ? {} : { skill: item.skill }
			};
		}
		/** Every recorded copy of a skill, or the item itself when it was never folded. */
		function skillPlacesOf(item) {
			if (item.skillPlaces !== void 0 && item.skillPlaces.length > 0) return item.skillPlaces;
			return [ownSkillPlace(item)];
		}
		/**
		* The skill copy the open view is looking at.
		* DSH and the bridge keep the DSH copy when one exists. Another agent's view
		* uses that agent's path, which stays on disk after the skill is copied into DSH.
		* @param item - capability.
		* @param filter - the sidebar view.
		* @returns the copy to show.
		*/
		function skillPlaceFor(item, filter) {
			const places = skillPlacesOf(item);
			if (filter.scope === "other") if (filter.agent !== "all") {
				const match = places.find((place) => place.agent === filter.agent);
				if (match !== void 0) return match;
			} else {
				const external = places.find((place) => place.agent !== "dsh");
				if (external !== void 0) return external;
			}
			return places.find((place) => place.agent === "dsh") ?? places.find((place) => place.agent === item.owner) ?? ownSkillPlace(item);
		}
		/**
		* Paths the overview lists. A specific agent shows one path. "其它 Agent / 全部"
		* lists every non-DSH copy, so a shared name does not collapse onto the DSH path.
		* @param item - capability.
		* @param filter - the sidebar view.
		* @returns the copies to render.
		*/
		function skillPathsFor(item, filter) {
			if (filter.scope === "other" && filter.agent === "all") {
				const external = skillPlacesOf(item).filter((place) => place.agent !== "dsh");
				if (external.length > 0) return external;
			}
			return [skillPlaceFor(item, filter)];
		}
		/**
		* Whether the card and drawer uninstall control can remove this item.
		* Skills follow `canRemove` even when they are not installed in DSH. MCP still
		* uninstalls only from DSH.
		* @param item - capability.
		* @returns true when the primary uninstall control is enabled.
		*/
		function canUninstall(item) {
			if (item.kind === "skill") return item.managed.canRemove;
			return inDsh(item) && item.managed.canRemove;
		}
		/**
		* Which agent an uninstall confirmation removes from.
		* An explicit agent wins. Otherwise a DSH-installed item (and every MCP row)
		* targets DSH, and an external-only skill targets its owner.
		* @param item - capability.
		* @param agent - agent chosen from a scope row, when the user named one.
		* @returns the agent id sent to the Host.
		*/
		function uninstallTarget(item, agent) {
			if (agent !== void 0) return agent;
			if (item.kind !== "skill" || item.installedScopes.includes("dsh")) return "dsh";
			return item.owner;
		}
		/**
		* Whether this agent's copy of a skill may be uninstalled.
		* User-level skills and the global `~/.agents` library are writable. Project
		* copies and product built-ins are not. MCP stays limited to a removable DSH row.
		* @param item - capability.
		* @param agent - agent whose copy would be removed.
		* @returns true when that copy is a user or global skill.
		*/
		function canRemoveFrom(item, agent) {
			if (item.kind !== "skill") return agent === "dsh" && item.managed.canRemove;
			if (item.removableScopes !== void 0) return item.removableScopes.includes(agent);
			return item.managed.canRemove;
		}
		/** Source recorded for one agent's copy, or for the item when no agent is named. */
		function copySource(item, agent) {
			if (agent === void 0) return item.skill?.source ?? item.source;
			const place = skillPlacesOf(item).find((entry) => entry.agent === agent);
			if (place?.skill?.source !== void 0) return place.skill.source;
			if (agent === item.owner) return item.skill?.source ?? item.source;
		}
		/**
		* Why a skill uninstall control is disabled.
		* DSH Bundled, another agent's built-in skills, and project skills stay installed.
		* @param item - capability.
		* @param agent - agent whose copy is blocked, when the control is per-agent.
		* @returns the sentence shown on the disabled control.
		*/
		function uninstallBlockedReason(item, agent) {
			const source = copySource(item, agent);
			if (item.kind === "skill" && source === "bundled") return "DSH Bundled 技能不能卸载";
			if (item.kind === "skill" && (source === "builtin" || agent === void 0 && item.managed.readOnlyReason === "builtin")) return "内置技能不能卸载";
			if (item.kind === "skill" && (source === "project-dsh" || source === "project-agents" || agent === void 0 && item.managed.readOnlyReason === "project")) return "项目里的 Skill 不能卸载";
			if (item.kind === "skill" && agent !== void 0 && !canRemoveFrom(item, agent)) return "项目里的 Skill 不能卸载";
			return item.managed.readOnlyReason ?? "capability-hub 只写入 DSH；其它 Agent 仅只读展示";
		}
		/** The source line the meta row shows when the view has not picked a copy. */
		function sourceText(item) {
			if (item.kind === "skill") return item.sourceLabel || item.skill?.source || item.source;
			return item.sourceLabel || item.source;
		}
		/**
		* Source line for the copy this view is looking at.
		* A skill imported into DSH keeps the other agent's label on that agent's page.
		* The DSH page is the one that shows `DSH · User`.
		* @param item - capability.
		* @param filter - the sidebar view.
		* @returns the label to render beside the folder icon.
		*/
		function viewSourceText(item, filter) {
			if (item.kind !== "skill") return sourceText(item);
			const labels = [...new Set(skillPathsFor(item, filter).map((place) => place.sourceLabel.trim()).filter((label) => label.length > 0))];
			return labels.length > 0 ? labels.join(" · ") : sourceText(item);
		}
		/** The tool meta the card and overview show. */
		function toolText(item) {
			if (item.kind !== "mcp") return sourceText(item);
			if (!item.toolCountKnown) return "未探测";
			return `${item.toolCount ?? item.tools.length} 个工具`;
		}
		/** The update time, or an em dash when a read-only source cannot report one. */
		function updatedText(item) {
			if (item.updatedAt === void 0) return "—";
			const date = new Date(item.updatedAt);
			if (Number.isNaN(date.getTime())) return "—";
			const now = /* @__PURE__ */ new Date();
			if (date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate()) return `今天 ${date.toLocaleTimeString("zh-CN", {
				hour: "2-digit",
				minute: "2-digit"
			})}`;
			return date.toLocaleDateString("zh-CN", {
				month: "numeric",
				day: "numeric"
			});
		}
		/** The mono identifier under an MCP name. */
		function targetId(item) {
			return item.managed.serverName ?? item.name;
		}
		/** Whether an item has a real failure/pending diagnostic to show. */
		function diagnostic(item) {
			return item.statusDetail ?? item.error?.message;
		}
		/** Why a non-DSH chip is disabled. */
		const READ_ONLY_HINT = "只读，不会修改该 Agent 配置";
		/** Why a non-DSH row cannot be toggled in the drawer. */
		const DSH_ONLY_HINT = "capability-hub 只写入 DSH；其它 Agent 仅只读展示";
		//#endregion
		//#region src/shell/store.ts
		/** Source tabs offered for each capability kind, first one is the default. */
		const INSTALL_TABS = {
			mcp: [
				"paste",
				"discover",
				"catalog"
			],
			skill: [
				"skill",
				"discover",
				"catalog"
			]
		};
		/** Toast lifetime, matching the Host undo window. */
		const TOAST_MS = 5e3;
		const INITIAL = {
			snapshot: null,
			connection: "connecting",
			error: null,
			filter: { ...DEFAULT_FILTER },
			queryDraft: "",
			listView: "list",
			globalOpen: false,
			selectedKey: null,
			drawerOpen: false,
			drawerTab: "overview",
			modal: null,
			installKind: "skill",
			installTab: "skill",
			pending: /* @__PURE__ */ new Set(),
			toasts: []
		};
		/** Readable message from any thrown value. */
		function errorText(error) {
			if (error instanceof Error && error.message.length > 0) return error.message;
			return typeof error === "string" && error.length > 0 ? error : "操作失败，请稍后重试";
		}
		/** One-line summary of a bulk result. */
		function bulkSummary(result, verb) {
			const items = result.items;
			const failed = items.filter((item) => !item.ok && item.skipped !== true).length;
			const skipped = items.filter((item) => item.skipped === true).length;
			const parts = [`${verb} ${items.filter((item) => item.ok).length} 项`];
			if (skipped > 0) parts.push(`跳过 ${skipped} 项`);
			if (failed > 0) parts.push(`失败 ${failed} 项`);
			return parts.join(" · ");
		}
		/** The first error in a bulk result, for the toast detail. */
		function bulkError(result) {
			return result.items.find((item) => !item.ok && item.skipped !== true && item.error !== void 0)?.error;
		}
		/** Host copy that only repeats the toggle the page already announces. */
		function repeatsToggle(message, name, enabled) {
			if (message === void 0) return false;
			const verb = enabled ? "启用" : "停用";
			return message === `已${verb} ${name}` || message === `已${verb}「${name}」`;
		}
		/** Best status after a successful toggle. */
		function enabledStatus(item, enabled) {
			if (!enabled) return "disabled";
			return item.kind === "skill" ? "enabled" : "connected";
		}
		/** A store shared by the sidebar panel and the centre page. */
		var HubStore = class {
			api;
			state = INITIAL;
			listeners = /* @__PURE__ */ new Set();
			disposed = false;
			started = false;
			stream;
			retryTimer;
			queryTimer;
			toastSeq = 0;
			toastTimers = /* @__PURE__ */ new Map();
			/** In-flight silent rescan started by a view switch. */
			quietScan;
			quietScanAgain = false;
			constructor(api) {
				this.api = api;
			}
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			getState = () => this.state;
			emit() {
				for (const listener of this.listeners) listener();
			}
			patch(next) {
				this.state = {
					...this.state,
					...next
				};
				this.emit();
			}
			/** Start the snapshot stream. Repeated calls are inert. */
			start() {
				if (this.started || this.disposed) return;
				this.started = true;
				this.connect(0);
			}
			connect(attempt) {
				if (this.disposed) return;
				this.patch({ connection: this.state.snapshot === null ? "connecting" : "live" });
				const consume = async () => {
					const stream = this.api.watch();
					this.stream = stream;
					for await (const snapshot of stream) {
						if (this.disposed) return;
						this.patch({
							snapshot,
							connection: "live",
							error: null
						});
					}
					throw new Error("实时连接已断开");
				};
				consume().catch((error) => {
					if (this.disposed) return;
					this.patch({
						connection: "offline",
						error: errorText(error)
					});
					const delay = Math.min(1e3 * 2 ** Math.min(attempt, 4), 8e3);
					this.retryTimer = setTimeout(() => this.connect(attempt + 1), delay);
				});
			}
			/** Force an immediate reconnect after the page shows the offline bar. */
			reconnect() {
				if (this.disposed) return;
				if (this.retryTimer !== void 0) {
					clearTimeout(this.retryTimer);
					this.retryTimer = void 0;
				}
				this.stream?.dispose();
				this.stream = void 0;
				this.connect(0);
			}
			/** Reload one snapshot now, independent of the stream. */
			async reload() {
				try {
					const snapshot = await this.api.snapshot();
					if (!this.disposed) this.patch({
						snapshot,
						connection: "live",
						error: null
					});
				} catch (error) {
					if (!this.disposed) this.patch({ error: errorText(error) });
				}
			}
			dispose() {
				this.disposed = true;
				this.stream?.dispose();
				this.stream = void 0;
				if (this.retryTimer !== void 0) clearTimeout(this.retryTimer);
				if (this.queryTimer !== void 0) clearTimeout(this.queryTimer);
				this.quietScanAgain = false;
				for (const timer of this.toastTimers.values()) clearTimeout(timer);
				this.toastTimers.clear();
				this.listeners.clear();
			}
			setScope(scope) {
				this.patch({
					filter: {
						...this.state.filter,
						scope,
						agent: scope === "other" ? "all" : this.state.filter.agent,
						status: "all"
					},
					selectedKey: null,
					drawerOpen: false,
					globalOpen: false
				});
				this.scanQuietly();
			}
			setAgent(agent) {
				this.patch({
					filter: {
						...this.state.filter,
						agent
					},
					selectedKey: null,
					drawerOpen: false
				});
				this.scanQuietly();
			}
			setType(type) {
				this.patch({ filter: {
					...this.state.filter,
					type,
					status: "all"
				} });
				this.scanQuietly();
			}
			/**
			* Rebuild the snapshot in the background. The current list stays on screen;
			* a later revision replaces it when the scan finds a change.
			*/
			scanQuietly() {
				if (this.disposed) return;
				if (this.quietScan !== void 0) {
					this.quietScanAgain = true;
					return;
				}
				this.quietScan = this.runQuietScan();
			}
			async runQuietScan() {
				try {
					do {
						this.quietScanAgain = false;
						try {
							await this.api.refresh();
						} catch {}
						if (this.disposed) return;
						await this.reload();
					} while (this.quietScanAgain && !this.disposed);
				} finally {
					this.quietScan = void 0;
				}
			}
			setStatus(status) {
				this.patch({ filter: {
					...this.state.filter,
					status
				} });
			}
			setSort(sort) {
				this.patch({ filter: {
					...this.state.filter,
					sort
				} });
			}
			setBridge(bridge) {
				this.patch({ filter: {
					...this.state.filter,
					bridge
				} });
			}
			/** 120ms debounce so typing does not filter the whole list per keystroke. */
			setQuery(text) {
				this.patch({ queryDraft: text });
				if (this.queryTimer !== void 0) clearTimeout(this.queryTimer);
				this.queryTimer = setTimeout(() => {
					this.patch({ filter: {
						...this.state.filter,
						query: text
					} });
				}, 120);
			}
			focusSearch() {
				const input = typeof document === "undefined" ? null : document.querySelector(".dsh-skill-mcp-hub [data-ch-search]");
				input?.focus();
				input?.select();
			}
			clearFilters() {
				if (this.queryTimer !== void 0) clearTimeout(this.queryTimer);
				this.patch({
					queryDraft: "",
					filter: {
						...this.state.filter,
						query: "",
						status: "all"
					}
				});
			}
			setListView(view) {
				this.patch({ listView: view });
			}
			/** Open or close the global capability band on the DSH page. */
			setGlobalOpen(open) {
				this.patch({ globalOpen: open });
			}
			openItem(key) {
				this.patch({
					selectedKey: key,
					drawerOpen: true,
					drawerTab: "overview"
				});
			}
			closeDrawer() {
				this.patch({ drawerOpen: false });
			}
			setDrawerTab(tab) {
				this.patch({ drawerTab: tab });
			}
			/** Opens on the page's current MCP/Skill tab, or on the kind of `only`. */
			openInstall(only) {
				const kind = this.installKindFor(only);
				this.patch({
					modal: {
						kind: "install",
						...only === void 0 ? {} : { only }
					},
					installKind: kind,
					installTab: INSTALL_TABS[kind][0]
				});
			}
			openInstallTab(tab, only) {
				const kind = tab === "paste" ? "mcp" : tab === "skill" ? "skill" : this.installKindFor(only);
				this.patch({
					modal: {
						kind: "install",
						...only === void 0 ? {} : { only }
					},
					installKind: kind,
					installTab: tab
				});
			}
			setInstallKind(kind) {
				if (kind === this.state.installKind) return;
				const tab = this.state.installTab;
				this.patch({
					installKind: kind,
					installTab: INSTALL_TABS[kind].includes(tab) ? tab : INSTALL_TABS[kind][0]
				});
			}
			setInstallTab(tab) {
				this.patch({ installTab: tab });
			}
			installKindFor(only) {
				if (only?.startsWith("mcp:") === true) return "mcp";
				if (only?.startsWith("skill:") === true) return "skill";
				return this.state.filter.type;
			}
			openUninstall(key, agent) {
				this.patch({ modal: agent === void 0 ? {
					kind: "uninstall",
					key
				} : {
					kind: "uninstall",
					key,
					agent
				} });
			}
			openActivity() {
				this.patch({ modal: { kind: "activity" } });
			}
			openTrash() {
				this.patch({ modal: { kind: "trash" } });
			}
			/** Put one recycle-bin item back and refresh the page. */
			async restoreTrash(id) {
				const key = `trash:${id}`;
				if (this.isPending(key)) return;
				this.patch({ pending: this.pendingWith(key, true) });
				try {
					const result = await this.api.restoreTrash(id);
					this.toast(result.message ?? "已恢复");
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
				} finally {
					this.patch({ pending: this.pendingWith(key, false) });
				}
			}
			/** Delete one recycle-bin item permanently. */
			async discardTrash(id) {
				const key = `trash:${id}`;
				if (this.isPending(key)) return;
				this.patch({ pending: this.pendingWith(key, true) });
				try {
					const result = await this.api.discardTrash(id);
					this.toast(result.message ?? "已从回收站删除");
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
				} finally {
					this.patch({ pending: this.pendingWith(key, false) });
				}
			}
			closeModal() {
				this.patch({ modal: null });
			}
			/** Esc closes the modal first, then the drawer. */
			escape() {
				if (this.state.modal !== null) {
					this.closeModal();
					return;
				}
				if (this.state.drawerOpen) this.closeDrawer();
			}
			toast(text, tone = "ok", undoToken) {
				const id = ++this.toastSeq;
				const toast = {
					id,
					text,
					tone,
					...undoToken === void 0 ? {} : { undoToken },
					expiresAt: Date.now() + TOAST_MS
				};
				this.patch({ toasts: [...this.state.toasts, toast].slice(-4) });
				const timer = setTimeout(() => {
					this.dismissToast(id);
				}, TOAST_MS);
				this.toastTimers.set(id, timer);
			}
			dismissToast(id) {
				const timer = this.toastTimers.get(id);
				if (timer !== void 0) clearTimeout(timer);
				this.toastTimers.delete(id);
				this.patch({ toasts: this.state.toasts.filter((toast) => toast.id !== id) });
			}
			async undo(toastId) {
				const toast = this.state.toasts.find((candidate) => candidate.id === toastId);
				if (toast?.undoToken === void 0) return;
				this.dismissToast(toastId);
				try {
					const result = await this.api.undo(toast.undoToken);
					if (result.status === "undone") this.toast(result.message ?? "已撤销");
					else if (result.status === "expired") this.toast("撤销已过期", "error");
					else this.toast(result.message ?? "撤销令牌已失效", "error");
				} catch (error) {
					this.toast(errorText(error), "error");
				}
				await this.reload();
			}
			isPending(key) {
				return this.state.pending.has(key);
			}
			pendingWith(key, active) {
				const next = new Set(this.state.pending);
				if (active) next.add(key);
				else next.delete(key);
				return next;
			}
			replaceItem(key, mutate) {
				const snapshot = this.state.snapshot;
				if (snapshot === null) return;
				this.patch({ snapshot: {
					...snapshot,
					items: snapshot.items.map((item) => item.key === key ? mutate(item) : item)
				} });
			}
			itemOf(key) {
				return this.state.snapshot?.items.find((item) => item.key === key);
			}
			async afterMutation() {
				try {
					await this.api.refresh();
				} catch {}
				await this.reload();
			}
			async toggleItem(item, enabled) {
				if (this.isPending(item.key)) return;
				if (!item.installedScopes.includes("dsh")) {
					this.toast("这项能力尚未安装到 DSH", "error");
					return;
				}
				const previous = item.status;
				this.patch({ pending: this.pendingWith(item.key, true) });
				this.replaceItem(item.key, (current) => ({
					...current,
					status: enabledStatus(current, enabled)
				}));
				try {
					const result = item.kind === "skill" ? await this.api.setSkillEnabled(item.name, enabled) : await this.api.setMcpEnabled(item.name, enabled);
					const verb = enabled ? "已启用" : "已停用";
					const already = `「${item.name}」已经${enabled ? "启用" : "停用"}`;
					if (result.message === already) this.toast(result.message);
					else {
						const detail = repeatsToggle(result.message, item.name, enabled) || result.message === void 0 ? result.application === "restart-required" ? "需要重启后生效" : void 0 : result.message;
						this.toast(`${verb} ${item.name}`, "ok", result.undoToken);
						if (detail !== void 0 && detail.length > 0) this.toast(detail);
					}
					await this.afterMutation();
				} catch (error) {
					this.replaceItem(item.key, (current) => ({
						...current,
						status: previous
					}));
					this.toast(errorText(error), "error");
				} finally {
					this.patch({ pending: this.pendingWith(item.key, false) });
				}
			}
			async toggle(key) {
				const item = this.itemOf(key);
				if (item === void 0) return;
				await this.toggleItem(item, item.status === "disabled");
			}
			async restart(item) {
				if (this.isPending(item.key)) return;
				if (!item.managed.canRestart) {
					this.toast(item.managed.readOnlyReason === "external" ? "只读来源，不能重启" : "这个来源不支持重启", "error");
					return;
				}
				const previous = item.status;
				this.patch({ pending: this.pendingWith(item.key, true) });
				if (item.kind === "mcp") this.replaceItem(item.key, (current) => ({
					...current,
					status: "connecting"
				}));
				try {
					const result = item.kind === "skill" ? await this.api.restartSkill(item.name) : await this.api.restartMcp(item.name);
					this.toast(result.message ?? (item.kind === "skill" ? `已刷新 ${item.name}` : `已重启 ${item.name}`));
					await this.afterMutation();
				} catch (error) {
					if (item.kind === "mcp") this.replaceItem(item.key, (current) => ({
						...current,
						status: previous
					}));
					this.toast(errorText(error), "error");
				} finally {
					this.patch({ pending: this.pendingWith(item.key, false) });
				}
			}
			/** Remove one capability after the confirmation dialog. */
			async confirmRemove() {
				const modal = this.state.modal;
				if (modal?.kind !== "uninstall") return;
				const item = this.itemOf(modal.key);
				if (item === void 0) {
					this.closeModal();
					return;
				}
				const agent = uninstallTarget(item, modal.agent);
				if (item.kind === "mcp") {
					if (!item.installedScopes.includes("dsh") || !item.managed.canRemove) {
						this.closeModal();
						this.toast("这项能力由只读来源提供，无法在这里卸载", "error");
						return;
					}
				} else if (agent === "dsh" && !item.managed.canRemove) {
					this.closeModal();
					const source = item.skill?.source ?? item.source;
					const named = source === "bundled" || source === "project-dsh" || source === "project-agents";
					this.toast(named ? uninstallBlockedReason(item) : "这项能力由只读来源提供，无法在这里卸载", "error");
					return;
				} else if (agent !== "dsh" && !item.installedScopes.includes(agent)) {
					this.closeModal();
					this.toast("这项能力没有安装在所选 Agent 上", "error");
					return;
				} else if (item.kind === "skill" && !canRemoveFrom(item, agent)) {
					this.closeModal();
					this.toast(uninstallBlockedReason(item, agent), "error");
					return;
				}
				if (this.isPending(item.key)) return;
				this.patch({ pending: this.pendingWith(item.key, true) });
				try {
					const result = item.kind === "skill" ? await this.api.removeSkill(item.name, agent) : await this.api.removeMcp(item.name);
					this.patch({
						modal: null,
						drawerOpen: false,
						selectedKey: null
					});
					this.toast(result.message ?? `已卸载 ${item.name}`, "ok", result.undoToken);
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
				} finally {
					this.patch({ pending: this.pendingWith(item.key, false) });
				}
			}
			/** Install one external capability into DSH. */
			async installKey(key) {
				if (this.isPending(key)) return;
				this.patch({ pending: this.pendingWith(key, true) });
				try {
					const result = await this.api.importCapabilities([key], "dsh");
					this.reportBulk(result, "已引入");
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
				} finally {
					this.patch({ pending: this.pendingWith(key, false) });
				}
			}
			/** Install every missing external capability. */
			async installAll(keys) {
				if (keys.length === 0) {
					this.toast("没有可引入的能力");
					return;
				}
				const pending = new Set(this.state.pending);
				for (const key of keys) pending.add(key);
				this.patch({ pending });
				try {
					const result = await this.api.importCapabilities(keys, "dsh");
					this.reportBulk(result, "已引入");
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
				} finally {
					const next = new Set(this.state.pending);
					for (const key of keys) next.delete(key);
					this.patch({ pending: next });
				}
			}
			reportBulk(result, verb) {
				const text = bulkSummary(result, verb);
				const error = bulkError(result);
				this.toast(error === void 0 ? text : `${text} · ${error}`, error === void 0 ? "ok" : "error", result.undoToken);
			}
			async parseMcpConfig(text) {
				return this.api.parseMcpConfig(text);
			}
			async installParsed(token, indices) {
				try {
					const result = await this.api.installParsed(token, indices);
					this.reportBulk(result, "已安装");
					this.patch({ modal: null });
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
					throw error;
				}
			}
			async installSkill(input) {
				try {
					const result = await this.api.installSkill(input);
					this.reportBulk(result, "已安装");
					if (result.pendingRefresh === true) this.toast("已安装，等待目录刷新后出现在列表");
					this.patch({ modal: null });
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
					throw error;
				}
			}
			async installSkillArchive(input) {
				try {
					const result = await this.api.installSkillArchive(input);
					this.reportBulk(result, "已安装");
					if (result.pendingRefresh === true) this.toast("已安装，等待目录刷新后出现在列表");
					this.patch({ modal: null });
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
					throw error;
				}
			}
			/** Read the editable draft of one inserted MCP row. */
			async mcpDraft(name) {
				return this.api.getMcpDraft(name);
			}
			async updateMcp(name, input) {
				try {
					const result = await this.api.updateMcp(name, input);
					this.toast(result.message ?? `已保存 ${name}`, "ok", result.undoToken);
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
					throw error;
				}
			}
			async listCatalog() {
				return this.api.listCatalog();
			}
			async installCatalog(names) {
				if (names.length === 0) {
					this.toast("请选择索引条目", "error");
					return;
				}
				try {
					const result = await this.api.installCatalog(names);
					this.reportBulk(result, "已安装");
					await this.afterMutation();
				} catch (error) {
					this.toast(errorText(error), "error");
				}
			}
			/**
			* Read one skill body for the drawer.
			* Omit `agent` (or pass `dsh`) to read the DSH copy. Another agent id reads
			* the file that still lives in that agent's directory.
			*/
			async skillContent(name, agent) {
				return this.api.getSkillContent(name, agent ?? "dsh");
			}
		};
		/** Visible items for one store state. */
		function selectVisible(state) {
			return state.snapshot === null ? [] : visibleItems(state.snapshot.items, state.filter);
		}
		/** Statistics for one store state. */
		function selectStats(state) {
			return state.snapshot === null ? [] : statsFor(state.snapshot.items, state.filter);
		}
		/** Selected item, if the drawer can show one. */
		function selectSelected(state) {
			if (state.selectedKey === null) return void 0;
			return state.snapshot?.items.find((item) => item.key === state.selectedKey);
		}
		//#endregion
		//#region src/shell/styles.ts
		/**
		* The prototype's stylesheet, mechanically scoped to `.dsh-skill-mcp-hub` and
		* prefixed with `ch-` / `--ch-`. Keeping it as one injected string means the
		* page looks identical in the browser host and the Desktop Electron shell, and
		* the host theme cannot leak into it.
		*/
		/** Style element marker so a second mount does not duplicate the sheet. */
		const STYLE_ID = "dsh-skill-mcp-hub-styles";
		const STYLES = String.raw`
.dsh-skill-mcp-hub{
  --ch-bg:#f7f6f3; --ch-panel:#fff; --ch-side:#f1f0eb; --ch-ink:#1c1b19; --ch-muted:#6d6961; --ch-faint:#9b968d;
  --ch-line:#e5e2da; --ch-line2:#d6d2c8; --ch-accent:#0e6b60; --ch-accent-dark:#0a5149; --ch-accent-soft:#e3f2ee;
  --ch-blue:#345f9c; --ch-blue-soft:#eaf0f9; --ch-amber:#a87016; --ch-amber-soft:#fbf1dd;
  --ch-red:#ae443b; --ch-red-soft:#faeae7; --ch-green:#2c7850; --ch-green-soft:#e6f3ea;
  --ch-r:12px; --ch-r-sm:8px; --ch-shadow:0 1px 2px rgba(30,28,24,.04),0 8px 26px rgba(30,28,24,.06);
  --ch-shadow-lg:0 18px 60px rgba(30,28,24,.16);
  --ch-drawer-w:468px;
  --ch-sans:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Segoe UI",sans-serif;
  --ch-mono:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace;
  background:var(--ch-bg); color:var(--ch-ink); font-family:var(--ch-sans); font-size:14px; line-height:1.55;
  -webkit-font-smoothing:antialiased; color-scheme:light; text-align:left; letter-spacing:normal;
  height:100%; min-height:0;
}
.dsh-skill-mcp-hub.ch-layer{display:contents}
.dsh-skill-mcp-hub *,.dsh-skill-mcp-hub *::before,.dsh-skill-mcp-hub *::after{box-sizing:border-box}
.dsh-skill-mcp-hub button,.dsh-skill-mcp-hub input,.dsh-skill-mcp-hub select,.dsh-skill-mcp-hub textarea{font:inherit;color:inherit}
.dsh-skill-mcp-hub button{cursor:pointer}
.dsh-skill-mcp-hub button:focus-visible,.dsh-skill-mcp-hub a:focus-visible,.dsh-skill-mcp-hub input:focus-visible,
.dsh-skill-mcp-hub select:focus-visible,.dsh-skill-mcp-hub textarea:focus-visible,.dsh-skill-mcp-hub [tabindex]:focus-visible{
  outline:2px solid var(--ch-accent);outline-offset:2px
}
.dsh-skill-mcp-hub .ch-i{width:16px;height:16px;flex:none;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.dsh-skill-mcp-hub .ch-mono{font-family:var(--ch-mono)}
.dsh-skill-mcp-hub .ch-muted{color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-faint{color:var(--ch-faint)}

/*
 * The page fills its host panel and scrolls the card column itself: the app
 * shell clips (overflow:hidden) the centre column, so a page that only grows
 * would hide every card below the fold. A host that leaves the height auto
 * still gets the old document-scroll behaviour, because the percentage and the
 * fr row both fall back to content height.
 */
.dsh-skill-mcp-hub .ch-app{display:grid;grid-template-columns:236px minmax(0,1fr);grid-template-rows:minmax(0,1fr);height:100%;min-height:0;background:var(--ch-bg)}
.dsh-skill-mcp-hub .ch-sidebar{min-height:0;background:var(--ch-side);border-right:1px solid var(--ch-line);display:flex;flex-direction:column;padding:20px 14px 14px;overflow:auto}
.dsh-skill-mcp-hub .ch-brand{display:flex;align-items:center;gap:10px;padding:0 8px 18px}
.dsh-skill-mcp-hub .ch-mark{width:32px;height:32px;border-radius:9px;background:var(--ch-accent);display:grid;place-items:center;color:#fff;flex:none}
.dsh-skill-mcp-hub .ch-mark .ch-i{width:18px;height:18px}
.dsh-skill-mcp-hub .ch-brand b{display:block;font-size:14px;letter-spacing:.01em}
.dsh-skill-mcp-hub .ch-brand small{display:block;color:var(--ch-faint);font-size:11px}
.dsh-skill-mcp-hub .ch-nav-label{font-size:11px;letter-spacing:.09em;color:var(--ch-faint);text-transform:uppercase;margin:16px 10px 7px;font-weight:600}
.dsh-skill-mcp-hub .ch-nav-item{width:100%;display:flex;align-items:center;gap:9px;border:0;background:transparent;text-align:left;padding:8px 10px;border-radius:9px;color:var(--ch-muted);font-size:13.5px}
.dsh-skill-mcp-hub .ch-nav-item:hover{background:#e9e7e0;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-nav-item.active{background:#fff;color:var(--ch-ink);box-shadow:0 1px 2px rgba(0,0,0,.05);font-weight:600}
.dsh-skill-mcp-hub .ch-count{margin-left:auto;font-size:11px;color:var(--ch-faint);background:#e4e2db;border-radius:20px;padding:0 7px;line-height:19px}
.dsh-skill-mcp-hub .ch-nav-item.active .ch-count{background:var(--ch-accent-soft);color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-caret,.dsh-skill-mcp-hub .ch-caret-slot{flex:none;width:16px;height:16px}
.dsh-skill-mcp-hub .ch-caret{transition:transform .2s}
.dsh-skill-mcp-hub .ch-nav-item.open .ch-caret{transform:rotate(90deg)}
.dsh-skill-mcp-hub .ch-subnav{margin:2px 0 4px 18px;padding-left:10px;border-left:1px solid var(--ch-line2);display:grid;gap:1px}
.dsh-skill-mcp-hub .ch-subnav button{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;padding:6px 8px;border-radius:7px;color:var(--ch-muted);font-size:12.5px;text-align:left}
.dsh-skill-mcp-hub .ch-subnav button:hover{background:#e9e7e0;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-subnav button.active{color:var(--ch-accent);background:var(--ch-accent-soft);font-weight:600}
.dsh-skill-mcp-hub .ch-subnav-empty{margin:4px 8px 2px;font-size:12px;line-height:1.45;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-dot{width:7px;height:7px;border-radius:50%;background:var(--ch-agent,var(--ch-faint));flex:none}
.dsh-skill-mcp-hub .ch-side-foot{margin-top:auto;padding-top:16px;border-top:1px solid var(--ch-line)}
.dsh-skill-mcp-hub .ch-plugin-chip{display:flex;align-items:center;gap:8px;padding:8px 9px;border-radius:9px;background:#e9e7e0;font-size:11.5px;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-plugin-chip b{color:var(--ch-ink);font-weight:600}
.dsh-skill-mcp-hub .ch-path-chip{position:relative;margin-top:8px;min-width:0;cursor:default}
.dsh-skill-mcp-hub .ch-path-chip-text{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-path-tip{
  display:none;position:absolute;z-index:6;left:0;right:0;bottom:calc(100% + 6px);
  padding:7px 9px;border-radius:8px;background:var(--ch-ink);color:#f6f4ef;
  font-family:var(--ch-mono);font-size:11px;line-height:1.45;word-break:break-all;
  box-shadow:var(--ch-shadow);pointer-events:none
}
.dsh-skill-mcp-hub .ch-path-chip:hover .ch-path-tip{display:block}
.dsh-skill-mcp-hub .ch-path-chip:hover{z-index:2}
.dsh-skill-mcp-hub .ch-live{display:inline-flex;align-items:center;gap:5px;margin-top:8px;font-size:11px;color:var(--ch-green)}
.dsh-skill-mcp-hub .ch-live i{width:6px;height:6px;border-radius:50%;background:var(--ch-green)}
.dsh-skill-mcp-hub .ch-live.off{color:var(--ch-amber)}
.dsh-skill-mcp-hub .ch-live.off i{background:var(--ch-amber)}

.dsh-skill-mcp-hub .ch-main{min-width:0;min-height:0;overflow-y:auto;overflow-x:hidden;padding:0 34px 70px;max-width:1500px;width:100%}
.dsh-skill-mcp-hub .ch-topbar{height:62px;display:flex;align-items:center;gap:14px;border-bottom:1px solid var(--ch-line);margin-bottom:26px}
.dsh-skill-mcp-hub .ch-crumb{font-size:12.5px;color:var(--ch-faint);display:flex;align-items:center;gap:7px;min-width:0}
.dsh-skill-mcp-hub .ch-crumb b{color:var(--ch-muted);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsh-skill-mcp-hub .ch-top-actions{margin-left:auto;display:flex;align-items:center;gap:8px}
.dsh-skill-mcp-hub .ch-searchbox{display:flex;align-items:center;gap:8px;background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:9px;padding:0 10px;height:34px;width:220px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-searchbox input{border:0;background:transparent;outline:0;width:100%;font-size:13px;min-width:0}
.dsh-skill-mcp-hub .ch-searchbox kbd{font-family:var(--ch-sans);font-size:10.5px;border:1px solid var(--ch-line2);border-radius:4px;padding:0 5px;color:var(--ch-faint);background:#faf9f6}
.dsh-skill-mcp-hub .ch-icon-btn{width:32px;height:32px;display:grid;place-items:center;border:1px solid var(--ch-line);background:var(--ch-panel);border-radius:8px;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-icon-btn:hover{color:var(--ch-ink);border-color:var(--ch-line2);background:#faf9f6}
.dsh-skill-mcp-hub .ch-icon-btn.ch-ghost{border-color:transparent;background:transparent}
.dsh-skill-mcp-hub .ch-icon-btn.ch-ghost:hover{background:#e9e7e0}

.dsh-skill-mcp-hub .ch-page-head{display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:20px}
.dsh-skill-mcp-hub .ch-eyebrow{color:var(--ch-accent);font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;margin:0 0 5px}
.dsh-skill-mcp-hub h1{font-size:27px;line-height:1.2;letter-spacing:-.02em;margin:0 0 5px;font-weight:650}
.dsh-skill-mcp-hub .ch-lede{margin:0;color:var(--ch-muted);font-size:13.5px;max-width:720px}
.dsh-skill-mcp-hub .ch-head-actions{margin-left:auto;display:flex;gap:8px;align-items:center}
.dsh-skill-mcp-hub .ch-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:9px;border:1px solid var(--ch-line2);background:var(--ch-panel);padding:8px 13px;font-size:13px;font-weight:550;color:var(--ch-ink);min-height:36px;white-space:nowrap}
.dsh-skill-mcp-hub .ch-btn:hover{border-color:#bcb7ab;background:#fcfbf8}
.dsh-skill-mcp-hub .ch-btn.ch-primary{background:var(--ch-accent);border-color:var(--ch-accent);color:#fff;box-shadow:0 2px 6px rgba(14,107,96,.18)}
.dsh-skill-mcp-hub .ch-btn.ch-primary:hover{background:var(--ch-accent-dark)}
.dsh-skill-mcp-hub .ch-btn.ch-danger{color:var(--ch-red);border-color:#e8c8c3}
.dsh-skill-mcp-hub .ch-btn.ch-sm{padding:5px 9px;min-height:28px;font-size:12px;border-radius:7px}
.dsh-skill-mcp-hub .ch-btn.ch-ghost{border-color:transparent;background:transparent;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-btn.ch-ghost:hover{background:#eceae4;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-btn:disabled,.dsh-skill-mcp-hub .ch-btn[aria-disabled="true"]{opacity:.5;cursor:not-allowed}
.dsh-skill-mcp-hub .ch-btn:disabled:hover,.dsh-skill-mcp-hub .ch-btn[aria-disabled="true"]:hover{background:var(--ch-panel);border-color:var(--ch-line2)}

.dsh-skill-mcp-hub .ch-notice{display:flex;align-items:center;gap:12px;background:var(--ch-accent-soft);border:1px solid #cfe6df;border-radius:var(--ch-r);padding:11px 14px;margin-bottom:18px;font-size:13px;color:#20594f}
.dsh-skill-mcp-hub .ch-notice .ch-i{color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-notice b{font-weight:650}
.dsh-skill-mcp-hub .ch-notice .ch-btn{margin-left:auto}

.dsh-skill-mcp-hub .ch-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:22px}
.dsh-skill-mcp-hub .ch-stat{background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:var(--ch-r);padding:14px 16px;box-shadow:0 1px 1px rgba(0,0,0,.02)}
.dsh-skill-mcp-hub .ch-stat .ch-label{font-size:12px;color:var(--ch-muted);display:flex;align-items:center;gap:6px}
.dsh-skill-mcp-hub .ch-stat .ch-num{font-size:25px;font-weight:650;letter-spacing:-.03em;line-height:1.25;margin-top:5px}
.dsh-skill-mcp-hub .ch-stat .ch-sub{font-size:11.5px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-stat .ch-sub.ch-warn{color:var(--ch-amber)}
.dsh-skill-mcp-hub .ch-stat .ch-sub.ch-good{color:var(--ch-green)}

.dsh-skill-mcp-hub .ch-toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.dsh-skill-mcp-hub .ch-seg{display:inline-flex;background:#eae8e2;border-radius:9px;padding:3px;gap:2px}
.dsh-skill-mcp-hub .ch-seg button{border:0;background:transparent;border-radius:7px;padding:6px 13px;font-size:12.5px;color:var(--ch-muted);display:inline-flex;align-items:center;gap:6px}
.dsh-skill-mcp-hub .ch-seg button.active{background:#fff;color:var(--ch-ink);font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.dsh-skill-mcp-hub .ch-select{height:32px;border:1px solid var(--ch-line);background:var(--ch-panel);border-radius:8px;padding:0 28px 0 10px;font-size:12.5px;color:var(--ch-muted);appearance:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236d6961' stroke-width='2'><path d='m6 9 6 6 6-6'/></svg>");background-repeat:no-repeat;background-position:right 9px center}
.dsh-skill-mcp-hub .ch-result-count{margin-left:auto;font-size:12.5px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-viewtoggle{display:inline-flex;border:1px solid var(--ch-line);border-radius:8px;overflow:hidden;background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-viewtoggle button{border:0;background:transparent;width:31px;height:30px;display:grid;place-items:center;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-viewtoggle button.active{background:#eceae4;color:var(--ch-ink)}

.dsh-skill-mcp-hub .ch-bands{display:grid;gap:22px}
.dsh-skill-mcp-hub .ch-band{display:grid;gap:10px;min-width:0}
.dsh-skill-mcp-hub .ch-band-label{display:flex;align-items:baseline;gap:10px;padding:0 2px;min-width:0}
.dsh-skill-mcp-hub .ch-band-label h2{margin:0;font-size:13px;font-weight:650;letter-spacing:.01em;white-space:nowrap}
.dsh-skill-mcp-hub .ch-band-label p{margin:0;color:var(--ch-faint);font-size:12px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-band-label .ch-count{margin-left:auto}
.dsh-skill-mcp-hub .ch-band-toggle{width:100%;display:flex;align-items:center;gap:10px;text-align:left;border:1px dashed var(--ch-line2);background:transparent;border-radius:var(--ch-r);padding:11px 14px;color:var(--ch-muted)}
.dsh-skill-mcp-hub button.ch-band-toggle:hover{border-color:#c4bfb4;background:#fff;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-band-copy{min-width:0}
.dsh-skill-mcp-hub .ch-band-toggle strong{display:block;color:var(--ch-ink);font-weight:650;font-size:13.5px}
.dsh-skill-mcp-hub .ch-band-toggle small{display:block;color:var(--ch-faint);font-weight:400;font-size:12px;margin-top:1px}
.dsh-skill-mcp-hub .ch-band-side{margin-left:auto;display:inline-flex;align-items:center;gap:8px;flex:none}
.dsh-skill-mcp-hub .ch-band-side .ch-count{margin-left:0}
.dsh-skill-mcp-hub .ch-band-caret{flex:none;color:var(--ch-faint);transition:transform .18s}
.dsh-skill-mcp-hub .ch-band-toggle[aria-expanded="true"] .ch-band-caret,.dsh-skill-mcp-hub .ch-band-toggle.ch-open .ch-band-caret{transform:rotate(90deg)}
.dsh-skill-mcp-hub .ch-band-toggle.ch-open{border-style:solid;background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-band-empty{background:var(--ch-panel);border:1px dashed var(--ch-line2);border-radius:var(--ch-r);padding:22px 16px;text-align:center;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-more{width:100%;display:flex;align-items:center;justify-content:center;gap:6px;border:1px dashed var(--ch-line2);background:transparent;border-radius:var(--ch-r);padding:8px 12px;color:var(--ch-muted);font-size:12.5px}
.dsh-skill-mcp-hub .ch-more:hover{border-color:#c4bfb4;background:#fff;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-more-caret{transition:transform .18s}
.dsh-skill-mcp-hub .ch-more[aria-expanded="true"] .ch-more-caret{transform:rotate(180deg)}
.dsh-skill-mcp-hub .ch-band-empty h3{margin:0 0 4px;font-size:14px;color:var(--ch-ink);font-weight:650}
.dsh-skill-mcp-hub .ch-band-empty p{margin:0 0 12px;font-size:12.5px}
.dsh-skill-mcp-hub .ch-cards{display:grid;gap:10px}
.dsh-skill-mcp-hub .ch-cards.ch-dense{gap:6px}
.dsh-skill-mcp-hub .ch-cards.ch-grid{grid-template-columns:repeat(auto-fill,minmax(330px,1fr))}
.dsh-skill-mcp-hub .ch-card{background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:var(--ch-r);padding:14px 15px;display:flex;gap:13px;align-items:flex-start;box-shadow:0 1px 1px rgba(0,0,0,.02);transition:border-color .15s,box-shadow .15s,transform .15s;cursor:pointer}
.dsh-skill-mcp-hub .ch-card:hover{border-color:#cfcbc1;box-shadow:var(--ch-shadow);transform:translateY(-1px)}
.dsh-skill-mcp-hub .ch-card.ch-compact{align-items:center;padding:8px 12px;gap:10px;box-shadow:none}
.dsh-skill-mcp-hub .ch-card.ch-compact:hover{transform:none;box-shadow:0 1px 1px rgba(0,0,0,.03)}
.dsh-skill-mcp-hub .ch-card.ch-compact .ch-avatar{width:28px;height:28px;border-radius:8px;font-size:12px}
.dsh-skill-mcp-hub .ch-card.ch-compact .ch-card-desc{margin:1px 0 0;-webkit-line-clamp:1}
.dsh-skill-mcp-hub .ch-card.ch-compact .ch-card-right{flex-direction:row;align-items:center}
.dsh-skill-mcp-hub .ch-cards.ch-grid .ch-card{flex-direction:column;min-height:196px}
.dsh-skill-mcp-hub .ch-avatar{width:38px;height:38px;border-radius:10px;display:grid;place-items:center;flex:none;font-weight:700;font-size:15px;color:#fff;background:var(--ch-av,var(--ch-accent));letter-spacing:-.02em}
.dsh-skill-mcp-hub .ch-avatar.ch-skill{border-radius:11px;font-size:16px}
.dsh-skill-mcp-hub .ch-card-body{min-width:0;flex:1}
.dsh-skill-mcp-hub .ch-card-title{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.dsh-skill-mcp-hub .ch-card-title h3{margin:0;font-size:14.5px;font-weight:650;letter-spacing:-.01em}
.dsh-skill-mcp-hub .ch-card-desc{margin:4px 0 7px;color:var(--ch-muted);font-size:12.5px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dsh-skill-mcp-hub .ch-catalog-note{display:flex;align-items:flex-start;gap:8px;margin:6px 0 0;font-size:12px;line-height:1.45;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-catalog-note .ch-badge{flex:none;margin-top:1px}
.dsh-skill-mcp-hub .ch-card.ch-compact .ch-catalog-note{margin-top:3px}
.dsh-skill-mcp-hub .ch-kv .ch-catalog-note{margin:0}
.dsh-skill-mcp-hub .ch-meta{display:flex;align-items:center;gap:12px;flex-wrap:wrap;color:var(--ch-faint);font-size:11.5px}
.dsh-skill-mcp-hub .ch-meta span{display:inline-flex;align-items:center;gap:4px}
.dsh-skill-mcp-hub .ch-badge{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;line-height:18px;padding:0 7px;border-radius:20px;background:#f0eee9;color:var(--ch-muted);font-weight:550;white-space:nowrap}
.dsh-skill-mcp-hub .ch-badge.ch-ok{background:var(--ch-green-soft);color:var(--ch-green)}
.dsh-skill-mcp-hub .ch-badge.ch-warn{background:var(--ch-amber-soft);color:var(--ch-amber)}
.dsh-skill-mcp-hub .ch-badge.ch-bad{background:var(--ch-red-soft);color:var(--ch-red)}
.dsh-skill-mcp-hub .ch-badge.ch-off{background:#eeece7;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-badge.ch-info{background:var(--ch-blue-soft);color:var(--ch-blue)}
.dsh-skill-mcp-hub .ch-badge.ch-brand{background:var(--ch-accent-soft);color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-badge b{width:5px;height:5px;border-radius:50%;background:currentColor;display:inline-block}
.dsh-skill-mcp-hub .ch-card-right{display:flex;flex-direction:column;align-items:flex-end;gap:10px;flex:none}
.dsh-skill-mcp-hub .ch-cards.ch-grid .ch-card-right{width:100%;flex-direction:row;align-items:center;justify-content:space-between}
.dsh-skill-mcp-hub .ch-scopeline{display:flex;align-items:center;justify-content:flex-end;gap:4px}
.dsh-skill-mcp-hub .ch-chip{min-width:22px;height:22px;border-radius:6px;border:1px solid var(--ch-line);background:#faf9f6;font-size:9.5px;font-weight:700;color:var(--ch-faint);display:grid;place-items:center;padding:0 5px;letter-spacing:-.02em}
.dsh-skill-mcp-hub .ch-chip.on{background:var(--ch-accent-soft);border-color:#cfe6df;color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-chip.add{color:var(--ch-accent);background:#fff}
.dsh-skill-mcp-hub .ch-chip.add:hover{border-color:var(--ch-accent);background:var(--ch-accent-soft)}
.dsh-skill-mcp-hub .ch-chip.ext{background:#fff}
.dsh-skill-mcp-hub .ch-chip.more{color:var(--ch-muted);background:#f3f1eb;cursor:default}
.dsh-skill-mcp-hub .ch-chip:disabled{cursor:not-allowed;opacity:.55}
.dsh-skill-mcp-hub .ch-chip:disabled:hover{border-color:var(--ch-line);color:var(--ch-faint);background:#faf9f6}
.dsh-skill-mcp-hub .ch-chip.on:disabled,.dsh-skill-mcp-hub .ch-chip.ext:disabled{opacity:1;cursor:default}
.dsh-skill-mcp-hub .ch-chip.on:disabled{color:var(--ch-accent);border-color:#cfe6df;background:var(--ch-accent-soft)}
.dsh-skill-mcp-hub .ch-chip.ext:disabled:hover{background:#fff}
.dsh-skill-mcp-hub .ch-card-actions{display:flex;align-items:center;gap:5px}
.dsh-skill-mcp-hub .ch-switch{width:32px;height:18px;border-radius:20px;border:0;background:#d8d5cd;position:relative;padding:0;transition:background .18s}
.dsh-skill-mcp-hub .ch-switch::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2);transition:transform .18s}
.dsh-skill-mcp-hub .ch-switch.on{background:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-switch.on::after{transform:translateX(14px)}
.dsh-skill-mcp-hub .ch-switch:disabled{opacity:.45;cursor:not-allowed}
.dsh-skill-mcp-hub .ch-mini{width:26px;height:26px;display:grid;place-items:center;border:0;background:transparent;border-radius:7px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-mini:hover{background:#eeece6;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-mini.ch-danger:hover{background:var(--ch-red-soft);color:var(--ch-red)}
.dsh-skill-mcp-hub .ch-mini:disabled{opacity:.4;cursor:not-allowed;background:transparent;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-empty{background:var(--ch-panel);border:1px dashed var(--ch-line2);border-radius:var(--ch-r);padding:48px 20px;text-align:center;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-empty .ch-em-ico{width:44px;height:44px;border-radius:12px;background:#eeece6;display:grid;place-items:center;margin:0 auto 12px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-empty h3{margin:0 0 5px;font-size:15px;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-empty p{margin:0 0 14px;font-size:13px}
.dsh-skill-mcp-hub .ch-origin{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;color:var(--ch-muted);background:#f1efe9;border-radius:20px;padding:1px 7px 1px 6px;white-space:nowrap}
.dsh-skill-mcp-hub .ch-origin .ch-dot{width:6px;height:6px}

.dsh-skill-mcp-hub .ch-scrim{position:fixed;inset:0;background:rgba(24,22,19,.28);opacity:0;pointer-events:none;transition:opacity .2s;z-index:30;backdrop-filter:blur(1px)}
.dsh-skill-mcp-hub .ch-scrim.show{opacity:1;pointer-events:auto}
/*
 * Wide panes leave an empty band between the 1500px column and a 468px drawer.
 * The page raises --ch-drawer-w so the panel grows left and that band stays a
 * short gutter. Skill text lives here, so the extra width belongs to the panel.
 */
.dsh-skill-mcp-hub .ch-drawer{position:fixed;top:0;right:0;height:100vh;width:var(--ch-drawer-w, 468px);max-width:100vw;background:var(--ch-panel);box-shadow:var(--ch-shadow-lg);z-index:40;transform:translateX(102%);transition:transform .24s cubic-bezier(.22,.7,.3,1);display:flex;flex-direction:column;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-drawer.show{transform:none}
.dsh-skill-mcp-hub .ch-drawer-head{padding:18px 18px 0;border-bottom:1px solid var(--ch-line);background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-drawer-head .ch-row{display:flex;align-items:center;gap:12px}
.dsh-skill-mcp-hub .ch-drawer-id{min-width:0;flex:1}
.dsh-skill-mcp-hub .ch-titleline{display:flex;align-items:center;gap:8px;min-width:0}
.dsh-skill-mcp-hub .ch-titleline h2{margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-titleline .ch-badge{flex:none}
.dsh-skill-mcp-hub .ch-drawer-head h2{font-size:16px;font-weight:650;letter-spacing:-.02em}
.dsh-skill-mcp-hub .ch-drawer-head .ch-sub{font-size:12px;color:var(--ch-faint);margin-top:2px}
.dsh-skill-mcp-hub .ch-drawer-head .ch-close{margin-left:auto;flex:none}
.dsh-skill-mcp-hub .ch-tabs{display:flex;gap:16px;margin-top:14px}
.dsh-skill-mcp-hub .ch-tabs button{border:0;background:transparent;padding:8px 0 10px;color:var(--ch-muted);font-size:13px;border-bottom:2px solid transparent;margin-bottom:-1px}
.dsh-skill-mcp-hub .ch-tabs button.active{color:var(--ch-accent);border-color:var(--ch-accent);font-weight:600}
.dsh-skill-mcp-hub .ch-drawer-body{padding:16px 18px 28px;overflow:auto;flex:1;background:var(--ch-bg)}
.dsh-skill-mcp-hub .ch-section{margin-bottom:16px}
.dsh-skill-mcp-hub .ch-section h4{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--ch-faint);margin:0 0 9px;font-weight:650}
.dsh-skill-mcp-hub .ch-kv{display:grid;grid-template-columns:72px minmax(0,1fr);gap:8px 12px;font-size:12.5px}
.dsh-skill-mcp-hub .ch-kv dt{color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-kv dd{margin:0;overflow-wrap:anywhere}
.dsh-skill-mcp-hub .ch-prose{font-size:13.5px;line-height:1.6;color:var(--ch-ink);margin:0}
.dsh-skill-mcp-hub .ch-code{background:#24231f;color:#e9e5dc;border-radius:10px;padding:12px 13px;font-family:var(--ch-mono);font-size:11.5px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;position:relative;margin:0;max-height:420px;overflow:auto}
.dsh-skill-mcp-hub .ch-code .ch-secret{color:#e5b96a}
.dsh-skill-mcp-hub .ch-code-bar{display:flex;justify-content:flex-end;gap:6px;margin-top:7px}
.dsh-skill-mcp-hub .ch-tool-row{display:flex;align-items:flex-start;gap:9px;padding:8px 0;border-bottom:1px solid #efede7;font-size:12.5px}
.dsh-skill-mcp-hub .ch-tool-row:last-child{border-bottom:0}
.dsh-skill-mcp-hub .ch-tool-row code{font-family:var(--ch-mono);font-size:11.5px;color:var(--ch-accent);background:var(--ch-accent-soft);padding:1px 5px;border-radius:5px;white-space:nowrap}
.dsh-skill-mcp-hub .ch-tool-row span{color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-trash-actions{display:flex;gap:6px;margin-left:auto;flex:none}
.dsh-skill-mcp-hub .ch-matrix{display:grid;gap:7px}
.dsh-skill-mcp-hub .ch-matrix-row{display:flex;align-items:center;gap:10px;border:1px solid var(--ch-line);border-radius:9px;padding:8px 10px;font-size:12.5px}
.dsh-skill-mcp-hub .ch-matrix-row .ch-dot{width:9px;height:9px}
.dsh-skill-mcp-hub .ch-matrix-row .ch-state{margin-left:auto;font-size:11.5px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-matrix-row .ch-state.on{color:var(--ch-accent);font-weight:600}
.dsh-skill-mcp-hub .ch-matrix-note{margin:9px 0 0;font-size:11.5px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-matrix-row .ch-textbtn{flex:none;font-size:12.5px}
.dsh-skill-mcp-hub .ch-quiet-danger{color:var(--ch-red)}
.dsh-skill-mcp-hub .ch-scope-lead{margin:0 0 12px;font-size:12.5px;line-height:1.55;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-drawer-foot{padding:12px 16px;border-top:1px solid var(--ch-line);display:flex;align-items:center;flex-wrap:wrap;gap:8px;justify-content:flex-end;background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-drawer-foot .ch-btn{padding:7px 11px}
.dsh-skill-mcp-hub .ch-drawer-foot .ch-btn.ch-ghost{margin-right:auto;padding-left:8px;padding-right:8px}
.dsh-skill-mcp-hub .ch-docbar{display:flex;align-items:center;gap:8px;margin-bottom:12px}
.dsh-skill-mcp-hub .ch-docbar .ch-seg{margin-right:auto}
.dsh-skill-mcp-hub .ch-read{background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:12px;padding:14px 16px 12px}
.dsh-skill-mcp-hub .ch-skill-lead{margin:0;font-size:14.5px;line-height:1.65;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-pillrow{display:flex;flex-wrap:wrap;gap:6px}
.dsh-skill-mcp-hub .ch-read .ch-pillrow{margin-top:12px}
.dsh-skill-mcp-hub .ch-read .ch-pillrow:first-child{margin-top:0}
.dsh-skill-mcp-hub .ch-hintline{margin:10px 0 0;font-size:12.5px;line-height:1.5;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-facts{margin-top:14px;padding-top:12px;border-top:1px solid var(--ch-line)}
.dsh-skill-mcp-hub .ch-fm{display:grid;gap:6px;margin:12px 0 0}
.dsh-skill-mcp-hub .ch-read .ch-fm:first-child{margin-top:0}
.dsh-skill-mcp-hub .ch-fm-row{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:10px;font-size:12.5px}
.dsh-skill-mcp-hub .ch-fm-row span{color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-fm-row b{font-weight:550;overflow-wrap:anywhere}
.dsh-skill-mcp-hub .ch-skill-doc{color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-skill-doc.ch-split{margin-top:12px;padding-top:12px;border-top:1px solid var(--ch-line)}
.dsh-skill-mcp-hub .ch-skill-h{font-weight:650;letter-spacing:-.02em;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-skill-h1{font-size:18px;margin:0 0 8px}
.dsh-skill-mcp-hub .ch-skill-h2{font-size:15.5px;margin:14px 0 6px}
.dsh-skill-mcp-hub .ch-skill-h3{font-size:13.5px;margin:12px 0 6px}
.dsh-skill-mcp-hub .ch-skill-doc .ch-skill-h:first-child{margin-top:0}
.dsh-skill-mcp-hub .ch-skill-doc p{margin:0 0 10px;font-size:13.5px;line-height:1.65;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-skill-doc ul,.dsh-skill-mcp-hub .ch-skill-doc ol{margin:0 0 10px;padding-left:1.2em}
.dsh-skill-mcp-hub .ch-skill-doc li{margin:3px 0;font-size:13.5px;line-height:1.55}
.dsh-skill-mcp-hub .ch-skill-doc li::marker{color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-skill-doc code{font-family:var(--ch-mono);font-size:12px;background:#efece4;padding:1px 5px;border-radius:4px}
.dsh-skill-mcp-hub .ch-skill-doc a{color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-skill-code{margin:0 0 12px;background:#fff;border:1px solid var(--ch-line);border-radius:8px;padding:10px 12px;font-family:var(--ch-mono);font-size:12px;line-height:1.55;white-space:pre-wrap;overflow-wrap:break-word;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-skill-quote{margin:0 0 12px;padding:0 0 0 12px;border-left:2px solid var(--ch-line2);color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-skill-hr{border:0;border-top:1px solid var(--ch-line);margin:14px 0}
.dsh-skill-mcp-hub .ch-skill-src{margin:0;background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:12px;padding:14px 16px;font-family:var(--ch-mono);font-size:12px;line-height:1.65;white-space:pre-wrap;overflow-wrap:break-word;word-break:normal;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-path{display:flex;align-items:center;gap:10px;margin-top:12px;padding:8px 8px 8px 12px;border:1px solid var(--ch-line);border-radius:10px;background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-path .ch-i{color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-path-text{min-width:0;flex:1;display:grid}
.dsh-skill-mcp-hub .ch-path-text b{font-size:12.5px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-path-text span{font-size:11px;color:var(--ch-faint);font-family:var(--ch-mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-trunc{margin:10px 0 0;font-size:12px;color:var(--ch-faint)}

.dsh-skill-mcp-hub .ch-modal-wrap{position:fixed;inset:0;z-index:50;display:grid;place-items:center;padding:22px;pointer-events:none}
.dsh-skill-mcp-hub .ch-modal{width:min(720px,100%);max-height:min(86vh,820px);background:var(--ch-panel);border-radius:16px;box-shadow:var(--ch-shadow-lg);display:flex;flex-direction:column;opacity:0;transform:translateY(10px) scale(.99);transition:opacity .18s,transform .18s;pointer-events:auto;overflow:hidden;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-modal-wrap.show .ch-modal{opacity:1;transform:none}
.dsh-skill-mcp-hub .ch-modal.ch-small{width:min(460px,100%)}
.dsh-skill-mcp-hub .ch-modal-head{padding:18px 20px 0;border-bottom:1px solid var(--ch-line)}
.dsh-skill-mcp-hub .ch-modal-head h2{margin:0;font-size:17px;letter-spacing:-.01em}
.dsh-skill-mcp-hub .ch-modal-head p{margin:4px 0 0;color:var(--ch-muted);font-size:12.5px}
.dsh-skill-mcp-hub .ch-modal-head .ch-tabs{margin-top:12px}
.dsh-skill-mcp-hub .ch-modal-body{padding:18px 20px;overflow:auto;flex:1}
.dsh-skill-mcp-hub .ch-modal-foot{padding:12px 20px;border-top:1px solid var(--ch-line);display:flex;align-items:center;gap:9px;background:#fcfbf8}
.dsh-skill-mcp-hub .ch-modal-foot .ch-hint{font-size:11.5px;color:var(--ch-faint);margin-right:auto}
.dsh-skill-mcp-hub label.ch-field{display:block;font-size:12px;color:var(--ch-muted);margin-bottom:12px}
.dsh-skill-mcp-hub label.ch-field span{display:block;margin-bottom:5px;font-weight:550;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-input,.dsh-skill-mcp-hub .ch-textarea,.dsh-skill-mcp-hub .ch-select2{width:100%;border:1px solid var(--ch-line2);background:#fff;border-radius:9px;padding:9px 11px;font-size:13px;outline:0}
.dsh-skill-mcp-hub .ch-textarea{min-height:170px;resize:vertical;font-family:var(--ch-mono);font-size:12px;line-height:1.6}
.dsh-skill-mcp-hub .ch-input:focus,.dsh-skill-mcp-hub .ch-textarea:focus,.dsh-skill-mcp-hub .ch-select2:focus{border-color:var(--ch-accent);box-shadow:0 0 0 3px var(--ch-accent-soft)}
.dsh-skill-mcp-hub .ch-input:disabled,.dsh-skill-mcp-hub .ch-select2:disabled{background:#f4f2ed;color:var(--ch-faint);cursor:not-allowed}
.dsh-skill-mcp-hub .ch-drop{display:flex;align-items:center;gap:12px;border:1px dashed var(--ch-line2);border-radius:10px;background:#fcfbf8;padding:14px 13px;cursor:pointer;transition:border-color .15s,background .15s}
.dsh-skill-mcp-hub .ch-drop:hover,.dsh-skill-mcp-hub .ch-drop.over{border-color:var(--ch-accent);background:var(--ch-accent-soft)}
.dsh-skill-mcp-hub .ch-drop .ch-i{color:var(--ch-accent);flex:none}
.dsh-skill-mcp-hub .ch-drop .ch-grow{flex:1;min-width:0}
.dsh-skill-mcp-hub .ch-drop b{display:block;font-size:12.5px;font-weight:600;color:var(--ch-ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-drop small{display:block;font-size:11.5px;color:var(--ch-faint);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-linkline{display:flex;align-items:center;gap:10px;font-size:11.5px;color:var(--ch-faint);margin:-5px 0 12px}
.dsh-skill-mcp-hub .ch-textbtn{border:0;background:transparent;color:var(--ch-accent);padding:0;font-size:11.5px;font-weight:600}
.dsh-skill-mcp-hub .ch-preview{border:1px solid var(--ch-line);border-radius:10px;overflow:hidden;margin-top:12px;max-height:280px;overflow-y:auto}
.dsh-skill-mcp-hub .ch-preview .ch-ph{background:#faf9f6;padding:8px 11px;font-size:11.5px;color:var(--ch-muted);border-bottom:1px solid var(--ch-line);display:flex;justify-content:space-between}
.dsh-skill-mcp-hub .ch-pick{display:flex;align-items:center;gap:10px;padding:9px 11px;border-bottom:1px solid #efede7;font-size:12.5px}
.dsh-skill-mcp-hub .ch-pick:last-child{border-bottom:0}
.dsh-skill-mcp-hub .ch-pick input{accent-color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-pick .ch-pname{font-weight:600}
.dsh-skill-mcp-hub .ch-pick .ch-pmeta{margin-left:auto;color:var(--ch-faint);font-size:11px;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-format-note{background:#faf9f6;border:1px solid var(--ch-line);border-radius:9px;padding:10px 12px;font-size:11.5px;color:var(--ch-muted);margin-bottom:12px}
.dsh-skill-mcp-hub .ch-format-note code{font-family:var(--ch-mono);color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-cand{display:flex;align-items:center;gap:10px;border:1px solid var(--ch-line);border-radius:9px;padding:10px 11px;margin-bottom:7px}
.dsh-skill-mcp-hub .ch-cand .ch-grow{flex:1;min-width:0}
.dsh-skill-mcp-hub .ch-cand b{font-size:12.5px;display:block}
.dsh-skill-mcp-hub .ch-cand small{color:var(--ch-faint);font-size:11px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsh-skill-mcp-hub .ch-impact{background:var(--ch-amber-soft);border:1px solid #ecd9b2;border-radius:10px;padding:11px 13px;font-size:12.5px;color:#765015;margin-bottom:12px;display:flex;gap:9px;align-items:flex-start}
.dsh-skill-mcp-hub .ch-impact b{color:#5d3f0c}
.dsh-skill-mcp-hub .ch-impact .ch-i{color:#a87016;margin-top:2px}
.dsh-skill-mcp-hub .ch-doc h3{font-size:13px;margin:16px 0 6px}
.dsh-skill-mcp-hub .ch-doc h3:first-child{margin-top:0}
.dsh-skill-mcp-hub .ch-doc p,.dsh-skill-mcp-hub .ch-doc li{font-size:12.5px;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-doc ul{padding-left:18px;margin:6px 0}
.dsh-skill-mcp-hub .ch-doc code{font-family:var(--ch-mono);font-size:11.5px;color:var(--ch-accent);background:var(--ch-accent-soft);padding:1px 5px;border-radius:4px}

.dsh-skill-mcp-hub .ch-toasts{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:70;display:grid;gap:8px;width:min(480px,calc(100vw - 32px))}
.dsh-skill-mcp-hub .ch-toast{background:#25241f;color:#f5f2eb;border-radius:10px;padding:11px 13px;display:flex;align-items:center;gap:10px;font-size:12.5px;box-shadow:0 12px 36px rgba(0,0,0,.24);animation:ch-rise .22s ease-out}
.dsh-skill-mcp-hub .ch-toast .ch-i{color:#8fd7c6}
.dsh-skill-mcp-hub .ch-toast.ch-error .ch-i{color:#f0aaa1}
.dsh-skill-mcp-hub .ch-toast button{margin-left:auto;border:0;background:transparent;color:#8fd7c6;font-weight:650;font-size:12px}
@keyframes ch-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

.dsh-skill-mcp-hub .ch-loading{display:grid;place-items:center;padding:70px 20px;color:var(--ch-muted);gap:12px}
.dsh-skill-mcp-hub .ch-spinner{width:26px;height:26px;border-radius:50%;border:2px solid var(--ch-line2);border-top-color:var(--ch-accent);animation:ch-spin .8s linear infinite}
@keyframes ch-spin{to{transform:rotate(360deg)}}
.dsh-skill-mcp-hub .ch-errorbar{display:flex;align-items:center;gap:10px;background:var(--ch-red-soft);border:1px solid #e8c8c3;border-radius:10px;padding:10px 13px;margin-bottom:15px;font-size:12.5px;color:#8a342c}
.dsh-skill-mcp-hub .ch-errorbar .ch-btn{margin-left:auto}

.dsh-skill-mcp-hub[data-ch-size="medium"] .ch-stats{grid-template-columns:repeat(2,1fr)}
.dsh-skill-mcp-hub[data-ch-size="medium"] .ch-main{padding:0 22px 60px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-app{display:flex;flex-direction:column}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-sidebar{position:relative;height:auto;flex:none;width:100%;border-right:0;border-bottom:1px solid var(--ch-line);padding:12px 14px;overflow:visible}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-main{flex:1;min-height:0}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-brand{padding-bottom:10px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-sidebar .ch-nav-label,
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-side-foot{display:none}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-sidebar .ch-nav{display:flex;gap:6px;overflow:auto;padding-bottom:2px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-nav-item{width:auto;white-space:nowrap}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-subnav{display:flex;margin:0;padding:0;border:0;overflow:auto}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-subnav button{width:auto;white-space:nowrap}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-main{padding:0 16px 50px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-topbar{height:54px;margin-bottom:20px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-searchbox{width:150px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-searchbox kbd{display:none}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-page-head{align-items:flex-start}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-head-actions{margin-left:0}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-drawer{width:100%}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-cards.ch-grid{grid-template-columns:1fr}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-modal-wrap{padding:0}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-modal{width:100%;max-height:94vh;border-radius:14px 14px 0 0;align-self:end}
.dsh-skill-mcp-hub[data-ch-size="small"] h1{font-size:22px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-stats{grid-template-columns:1fr 1fr;gap:8px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-stat{padding:11px 12px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-stat .ch-num{font-size:21px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-searchbox{width:118px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-crumb span{display:none}
`;
		let installed = false;
		/**
		* Inject the scoped sheet once per document.
		* @param doc - document that will host the page.
		*/
		function ensureStyles(doc = document) {
			if (installed || doc.getElementById(STYLE_ID) !== null) {
				installed = true;
				return;
			}
			const style = doc.createElement("style");
			style.id = STYLE_ID;
			style.textContent = STYLES;
			doc.head.appendChild(style);
			installed = true;
		}
		//#endregion
		//#region src/shell/components/common.tsx
		/** The deterministic square/tile avatar. */
		function Avatar({ name, skill }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: skill ? "ch-avatar ch-skill" : "ch-avatar",
				style: { "--ch-av": colorFor(name) },
				"aria-hidden": "true",
				children: initialOf(name)
			});
		}
		/**
		* Badge and one-line reason for a skill the model catalog omits, or for a
		* disable that did not actually remove it from `<available_skills>`.
		*/
		function CatalogMark({ item }) {
			const note = skillCatalogNote(item);
			if (note?.label === void 0 || note.detail === void 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				className: "ch-catalog-note",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: note.listed ? "ch-badge ch-info" : "ch-badge ch-warn",
					children: note.label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: note.detail })]
			});
		}
		/** Status chip with the prototype's dot. */
		function StatusBadge({ item }) {
			const tone = statusTone(item);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: tone.length > 0 ? `ch-badge ch-${tone}` : "ch-badge",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {}), statusLabel(item)]
			});
		}
		/** How many third-party chips stay visible before the rest collapse to a count. */
		const VISIBLE_SCOPE_CHIPS = 4;
		/**
		* Where this capability is installed.
		* Uninstalled third-party agents are omitted. A missing DSH install stays as
		* one `+ DSH` chip. An installed skill chip uninstalls that agent's copy;
		* MCP chips stay read-only.
		*/
		function ScopeChips({ item, agents, store, disabled, busy = false }) {
			const stop = (event) => {
				event.preventDefault();
				event.stopPropagation();
			};
			const dsh = agents.find((agent) => agent.id === "dsh");
			const dshInstalled = dsh !== void 0 && item.installedScopes.includes("dsh");
			const dshLocked = item.kind === "skill" && dshInstalled && !item.managed.canRemove;
			const dshWritable = dsh !== void 0 && dsh.writable && !(disabled ?? false) && !busy && !dshLocked;
			const others = agents.filter((agent) => agent.id !== "dsh" && item.installedScopes.includes(agent.id));
			const overflow = others.length > VISIBLE_SCOPE_CHIPS ? others.slice(VISIBLE_SCOPE_CHIPS) : [];
			const shown = overflow.length > 0 ? others.slice(0, VISIBLE_SCOPE_CHIPS) : others;
			const dshLabel = dsh === void 0 ? "" : dshLocked ? uninstallBlockedReason(item) : busy ? `正在把 ${item.name} 引入 ${dsh.name}` : dshInstalled ? `从 ${dsh.name} 卸载` : `安装到 ${dsh.name}`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-scopeline",
				"aria-label": "安装范围",
				children: [
					dsh !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: dshInstalled ? "ch-chip on" : "ch-chip add",
						disabled: !dshWritable,
						title: dshLabel,
						"aria-label": dshLabel,
						onClick: (event) => {
							stop(event);
							if (!dshWritable) return;
							if (dshInstalled) store.openUninstall(item.key);
							else store.installKey(item.key);
						},
						children: dshInstalled ? dsh.short : `+ ${dsh.short}`
					}) : null,
					shown.map((agent) => {
						const skillCopy = item.kind === "skill" && canRemoveFrom(item, agent.id);
						const label = skillCopy ? `从 ${agent.name} 卸载` : item.kind === "skill" ? uninstallBlockedReason(item, agent.id) : `${agent.name}已安装。${READ_ONLY_HINT}`;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ch-chip ext",
							style: {
								"--ch-agent": agent.color,
								color: agent.color,
								borderColor: agent.color
							},
							disabled: !skillCopy || (disabled ?? false),
							title: label,
							"aria-label": label,
							onClick: (event) => {
								stop(event);
								if (!skillCopy || (disabled ?? false)) return;
								store.openUninstall(item.key, agent.id);
							},
							children: agent.short
						}, agent.id);
					}),
					overflow.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "ch-chip more",
						title: overflow.map((agent) => agent.name).join("、"),
						children: ["+", overflow.length]
					}) : null
				]
			});
		}
		/** One titled block inside the drawer. */
		function Section({ title, children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-section",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", { children: title }), children]
			});
		}
		//#endregion
		//#region src/shell/components/CapabilityCard.tsx
		/** Stop a nested control from opening the drawer. */
		function isolate(action) {
			return (event) => {
				event.preventDefault();
				event.stopPropagation();
				action();
			};
		}
		/**
		* One item.
		* @param props - item, agent views and actions.
		* @returns the card.
		*/
		function CapabilityCard({ item, agents, store, bridgeMissing, compact = false, pending = false, filter = DEFAULT_FILTER }) {
			const owner = new Map(agents.map((agent) => [agent.id, agent])).get(item.owner);
			const skill = item.kind === "skill";
			const installed = inDsh(item);
			const sourceLine = skill ? viewSourceText(item, filter) : toolText(item);
			const showCatalog = skill && skillPathsFor(item, filter).every((place) => place.agent === "dsh");
			const on = item.status !== "disabled";
			const canToggle = installed && item.managed.canToggle;
			const canRestart = item.kind === "mcp" && item.managed.canRestart;
			const canRemove = canUninstall(item);
			const open = () => store.openItem(item.key);
			const readonlyReason = item.managed.readOnlyReason ?? "capability-hub 只写入 DSH；其它 Agent 仅只读展示";
			const description = item.description.length > 0 ? item.description : "暂无描述";
			const showDescription = !compact || item.description.length > 0 && item.description !== "未提供描述";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
				className: compact ? "ch-card ch-compact" : "ch-card",
				role: "button",
				tabIndex: 0,
				"aria-label": `查看 ${item.name} 详情`,
				onClick: open,
				onKeyDown: (event) => {
					if (event.key === "Enter" || event.key === " ") {
						event.preventDefault();
						open();
					}
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Avatar, {
						name: item.name,
						skill
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-card-body",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-card-title",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: item.name }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatusBadge, { item }),
									compact ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ch-badge",
										children: skill ? sourceLine : item.sourceLabel
									}) : skill ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ch-badge ch-brand",
										children: "Skill"
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ch-badge",
										children: item.transport === "streamable-http" ? "HTTP" : "stdio"
									}),
									owner !== void 0 && item.owner !== "dsh" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "ch-origin",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
											className: "ch-dot",
											style: { "--ch-agent": owner.color }
										}), owner.short]
									}) : null
								]
							}),
							showDescription ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ch-card-desc",
								children: description
							}) : null,
							showCatalog ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CatalogMark, { item }) : null,
							compact ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-meta",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: skill ? "folder" : "bolt" }), sourceLine] }), skill ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ch-mono",
									children: targetId(item)
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-card-right",
						children: [compact ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScopeChips, {
							item,
							agents,
							store,
							busy: pending
						}), bridgeMissing ? installed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "ch-badge ch-ok",
							children: "已同步到 DSH"
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ch-btn ch-sm ch-primary",
							disabled: pending,
							"aria-busy": pending,
							onClick: isolate(() => {
								store.installKey(item.key);
							}),
							children: pending ? "引入中…" : "引入"
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-card-actions",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									role: "switch",
									"aria-checked": on && installed,
									"aria-label": `${on && installed ? "停用" : "启用"} ${item.name}`,
									className: on && installed ? "ch-switch on" : "ch-switch",
									disabled: !canToggle,
									title: !installed ? DSH_ONLY_HINT : canToggle ? void 0 : `来源只读：${readonlyReason}`,
									onClick: isolate(() => {
										store.toggle(item.key);
									})
								}),
								skill ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ch-mini",
									title: canRestart ? "重启连接" : `只读：${readonlyReason}`,
									"aria-label": `重启 ${item.name}`,
									disabled: !canRestart,
									onClick: isolate(() => {
										store.restart(item);
									}),
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "refresh" })
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ch-mini ch-danger",
									title: canRemove ? "卸载" : uninstallBlockedReason(item),
									"aria-label": `卸载 ${item.name}`,
									disabled: !canRemove,
									onClick: isolate(() => store.openUninstall(item.key)),
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "trash" })
								})
							]
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/shell/components/CapabilityList.tsx
		/**
		* The capability list. On the DSH page the agent's own skills and MCP servers
		* stay in front; capabilities every agent inherits sit in a disclosure and
		* open as compact rows. Other views keep a single flat list.
		*/
		/** How many cards a collapsed category keeps visible. */
		const PREVIEW_COUNT = 3;
		/** Per-category expand state. Each id opens and closes on its own. */
		function useOpenBands() {
			const [openIds, setOpenIds] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			return {
				open: (id) => openIds.has(id),
				toggle: (id) => {
					setOpenIds((current) => {
						const next = new Set(current);
						if (next.has(id)) next.delete(id);
						else next.add(id);
						return next;
					});
				}
			};
		}
		const BAND_COPY = {
			skill: {
				agentTitle: "本 Agent 的 Skill",
				agentHint: "装在这个 Agent 自己的技能目录里",
				globalTitle: "全局 Skill",
				globalHint: "来自 ~/.agents/skills，所有 Agent 共用",
				emptyTitle: "这个 Agent 还没有自己的 Skill",
				emptyHint: "装进这个 Agent 的技能目录后会出现在这里。内置技能和 ~/.agents/skills 里的全局技能分开放。",
				filteredTitle: "没有符合筛选的本 Agent Skill"
			},
			mcp: {
				agentTitle: "本 Agent 的 MCP",
				agentHint: "写在当前 profile、这个 Agent 会连接的服务",
				globalTitle: "全局 MCP",
				globalHint: "Bundle 和继承配置，所有 Agent 共用",
				emptyTitle: "这个 Agent 还没有自己的 MCP",
				emptyHint: "装上之后会出现在这里。全局服务先收着，需要时再打开。",
				filteredTitle: "没有符合筛选的本 Agent MCP"
			}
		};
		/**
		* One list for the open view.
		* @param props - live state, the filtered items and the agents used by scope chips.
		* @returns the list, or the empty state when nothing matches.
		*/
		function CapabilityList({ state, store, visible, agents }) {
			const bands = useOpenBands();
			const bridge = state.filter.scope === "bridge";
			if (visible.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-empty",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ch-em-ico",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "search" })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: "没有匹配的能力" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "换个关键词，或清空筛选条件再试。" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ch-btn ch-sm",
						onClick: () => store.clearFilters(),
						children: "清空筛选"
					})
				]
			});
			const grid = state.listView === "grid";
			if (state.filter.scope !== "dsh") {
				if (state.filter.type !== "skill") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardColumn, {
					items: visible,
					agents,
					store,
					bridge,
					grid,
					compact: false,
					pending: state.pending,
					filter: state.filter
				});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkillOriginBands, {
					parts: partitionSkillOrigin(visible, state.filter),
					store,
					agents,
					bridge,
					grid,
					pending: state.pending,
					filter: state.filter,
					bands
				});
			}
			const parts = partitionReach(visible);
			if (state.filter.type === "skill") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkillBands, {
				parts: partitionSkillOrigin(visible, state.filter),
				state,
				store,
				agents,
				bridge,
				grid,
				bands
			});
			if (parts.global.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandList, {
				bandId: "mcp:agent",
				items: parts.agent,
				bands,
				children: (shown) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardColumn, {
					items: shown,
					agents,
					store,
					bridge,
					grid,
					compact: false,
					pending: state.pending,
					filter: state.filter
				})
			});
			const copy = BAND_COPY[state.filter.type];
			const searching = state.filter.query.trim().length > 0;
			const filtered = state.filter.status !== "all" || searching;
			const attention = parts.global.filter((item) => needsAttention(item.status)).length;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-bands",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: "ch-band",
					"aria-label": copy.agentTitle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-band-label",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: copy.agentTitle }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: copy.agentHint }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ch-count",
								children: parts.agent.length
							})
						]
					}), parts.agent.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-band-empty",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: filtered ? copy.filteredTitle : copy.emptyTitle }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: filtered ? "换个关键词，或清空筛选条件再试。" : copy.emptyHint }),
							filtered ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ch-btn ch-sm",
								onClick: () => store.clearFilters(),
								children: "清空筛选"
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "ch-btn ch-sm ch-primary",
								onClick: () => store.openInstall(),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "plus" }), "安装能力"]
							})
						]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandList, {
						bandId: "mcp:agent",
						items: parts.agent,
						bands,
						children: (shown) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardColumn, {
							items: shown,
							agents,
							store,
							bridge,
							grid,
							compact: false,
							pending: state.pending,
							filter: state.filter
						})
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: "ch-band",
					"aria-label": copy.globalTitle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-band-label",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: copy.globalTitle }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: copy.globalHint }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "ch-band-side",
								children: [attention > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "ch-badge ch-warn",
									children: [attention, " 项需要处理"]
								}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ch-count",
									children: parts.global.length
								})]
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandList, {
						bandId: "mcp:global",
						items: parts.global,
						bands,
						children: (shown) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardColumn, {
							items: shown,
							agents,
							store,
							bridge,
							grid: false,
							compact: true,
							pending: state.pending,
							filter: state.filter
						})
					})]
				})]
			});
		}
		/** DSH skills: the model catalog, then built-in, this agent, and the shared library. */
		function SkillBands({ parts, state, store, agents, bridge, grid, bands }) {
			const copy = BAND_COPY.skill;
			const searching = state.filter.query.trim().length > 0;
			const filtered = state.filter.status !== "all" || searching;
			const listed = [
				...parts.builtin,
				...parts.agent,
				...parts.global
			].filter((item) => skillCatalogNote(item)?.listed === true);
			const globalOmitted = parts.global.filter((item) => skillCatalogNote(item)?.listed === false).length;
			const attention = parts.global.filter((item) => needsAttention(item.status)).length;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-bands",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "ch-band",
						"aria-label": "有效技能",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-band-label",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: "有效技能" }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "写入会话上下文的 <available_skills>，含内置、本 Agent 与全局里模型可调用的技能" }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ch-count",
									children: listed.length
								})
							]
						}), listed.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-band-empty",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: filtered ? "没有符合筛选的有效技能" : "没有会进入模型目录的技能" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "已停用或关闭了模型调用的技能留在下面，并标了原因。" })]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandList, {
							bandId: "skill:catalog",
							items: listed,
							bands,
							children: (shown) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardColumn, {
								items: shown,
								agents,
								store,
								bridge,
								grid: false,
								compact: true,
								pending: state.pending,
								filter: state.filter
							})
						})]
					}),
					parts.builtin.length === 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "ch-band",
						"aria-label": "内置 Skill",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-band-label",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: "内置 Skill" }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "随产品发布，不能在这里卸载" }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ch-count",
									children: parts.builtin.length
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandList, {
							bandId: "skill:builtin",
							items: parts.builtin,
							bands,
							children: (shown) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardColumn, {
								items: shown,
								agents,
								store,
								bridge,
								grid,
								compact: false,
								pending: state.pending,
								filter: state.filter
							})
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "ch-band",
						"aria-label": copy.agentTitle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-band-label",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: copy.agentTitle }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: copy.agentHint }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ch-count",
									children: parts.agent.length
								})
							]
						}), parts.agent.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-band-empty",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: filtered ? copy.filteredTitle : copy.emptyTitle }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: filtered ? "换个关键词，或清空筛选条件再试。" : copy.emptyHint }),
								filtered ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ch-btn ch-sm",
									onClick: () => store.clearFilters(),
									children: "清空筛选"
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "ch-btn ch-sm ch-primary",
									onClick: () => store.openInstall(),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "plus" }), "安装能力"]
								})
							]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandList, {
							bandId: "skill:agent",
							items: parts.agent,
							bands,
							children: (shown) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardColumn, {
								items: shown,
								agents,
								store,
								bridge,
								grid,
								compact: false,
								pending: state.pending,
								filter: state.filter
							})
						})]
					}),
					parts.global.length === 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "ch-band",
						"aria-label": copy.globalTitle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-band-label",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: copy.globalTitle }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: copy.globalHint }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "ch-band-side",
									children: [
										globalOmitted > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "ch-badge ch-warn",
											children: [globalOmitted, " 个不在模型目录"]
										}) : null,
										attention > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "ch-badge ch-warn",
											children: [attention, " 项需要处理"]
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ch-count",
											children: parts.global.length
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandList, {
							bandId: "skill:global",
							items: parts.global,
							bands,
							children: (shown) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardColumn, {
								items: shown,
								agents,
								store,
								bridge,
								grid: false,
								compact: true,
								pending: state.pending,
								filter: state.filter
							})
						})]
					})
				]
			});
		}
		/** Other agents: built-in, that agent's own skills, then the shared library. */
		function SkillOriginBands({ parts, store, agents, bridge, grid, pending, filter, bands }) {
			const copy = BAND_COPY.skill;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "ch-bands",
				children: [
					{
						id: "skill:builtin",
						title: "内置 Skill",
						hint: "随产品发布，不能在这里卸载",
						items: parts.builtin
					},
					{
						id: "skill:agent",
						title: copy.agentTitle,
						hint: copy.agentHint,
						items: parts.agent
					},
					{
						id: "skill:global",
						title: copy.globalTitle,
						hint: copy.globalHint,
						items: parts.global
					}
				].filter((group) => group.items.length > 0).map((group) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: "ch-band",
					"aria-label": group.title,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-band-label",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: group.title }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: group.hint }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ch-count",
								children: group.items.length
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandList, {
						bandId: group.id,
						items: group.items,
						bands,
						children: (shown) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardColumn, {
							items: shown,
							agents,
							store,
							bridge,
							grid,
							compact: false,
							pending,
							filter
						})
					})]
				}, group.id))
			});
		}
		/** First three cards, with a control that opens or closes only this category. */
		function BandList({ bandId, items, bands, children }) {
			const expanded = bands.open(bandId);
			const shown = expanded ? items : items.slice(0, PREVIEW_COUNT);
			const hidden = items.length - shown.length;
			if (items.length <= PREVIEW_COUNT) return children(shown);
			const toggle = () => bands.toggle(bandId);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandToggle, {
					expanded: true,
					label: "收起",
					onClick: toggle
				}) : null,
				children(shown),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BandToggle, {
					expanded,
					label: expanded ? "收起" : `更多 · 还有 ${hidden} 个`,
					onClick: toggle
				})
			] });
		}
		/** Opens or closes one category. The expanded list repeats it above the cards. */
		function BandToggle({ expanded, label, onClick }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "ch-more",
				"aria-expanded": expanded,
				onClick,
				children: [label, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
					name: "down",
					className: "ch-more-caret"
				})]
			});
		}
		/** The card stack, full cards or the compact global index. */
		function CardColumn({ items, agents, store, bridge, grid, compact, pending, filter }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: compact ? "ch-cards ch-dense" : grid ? "ch-cards ch-grid" : "ch-cards",
				children: items.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CapabilityCard, {
					item,
					agents,
					store,
					bridgeMissing: bridge,
					compact,
					pending: pending.has(item.key),
					filter
				}, `${item.key}:${item.owner}`))
			});
		}
		//#endregion
		//#region src/shell/hooks.ts
		/**
		* Small React helpers shared by the drawer and the dialogs: exit-presence so
		* the CSS transitions can finish, a focus trap, and focus restoration.
		*/
		/**
		* Keep an element mounted long enough to play its closing transition.
		* @param open - whether it should be visible.
		* @param durationMs - transition duration.
		* @returns whether the element should render.
		*/
		function usePresence(open, durationMs) {
			const [mounted, setMounted] = (0, react.useState)(open);
			(0, react.useEffect)(() => {
				if (open) {
					setMounted(true);
					return;
				}
				const timer = setTimeout(() => setMounted(false), durationMs);
				return () => clearTimeout(timer);
			}, [open, durationMs]);
			return mounted;
		}
		/**
		* Focus the first control on open, trap Tab inside, and restore the previous
		* focus on close. `open` stays false while a closed dialog plays its exit.
		* @param open - whether the dialog is interactive.
		* @param ref - dialog root.
		*/
		function useFocusTrap(open, ref) {
			(0, react.useEffect)(() => {
				if (!open) return;
				const previous = typeof document === "undefined" ? null : document.activeElement;
				const timer = setTimeout(() => {
					const root = ref.current;
					if (root === null) return;
					root.querySelector("[data-ch-autofocus], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex=\"-1\"])")?.focus();
				}, 40);
				const onKeyDown = (event) => {
					if (event.key !== "Tab") return;
					const root = ref.current;
					if (root === null) return;
					const nodes = [...root.querySelectorAll("button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex=\"-1\"])")];
					if (nodes.length === 0) return;
					const first = nodes[0];
					const last = nodes[nodes.length - 1];
					if (first === void 0 || last === void 0) return;
					if (event.shiftKey && document.activeElement === first) {
						event.preventDefault();
						last.focus();
					} else if (!event.shiftKey && document.activeElement === last) {
						event.preventDefault();
						first.focus();
					}
				};
				document.addEventListener("keydown", onKeyDown);
				return () => {
					clearTimeout(timer);
					document.removeEventListener("keydown", onKeyDown);
					previous?.focus?.();
				};
			}, [open, ref]);
		}
		/** Copy text and report whether the clipboard path worked. */
		async function copyText(text) {
			try {
				if (navigator.clipboard === void 0) return false;
				await navigator.clipboard.writeText(text);
				return true;
			} catch {
				return false;
			}
		}
		//#endregion
		//#region src/shell/components/SkillDoc.tsx
		/**
		* Readable view of a SKILL.md. Frontmatter becomes a short summary; the body
		* is rendered as text. The raw file stays one toggle away.
		*/
		const FIELD_LABEL = {
			license: "许可证",
			compatibility: "兼容性",
			metadata: "元数据",
			"allowed-tools": "允许的工具"
		};
		const HIDDEN_FIELDS = /* @__PURE__ */ new Set([
			"name",
			"description",
			"disable-model-invocation",
			"user-invocable"
		]);
		/** Split a `---` header from the markdown body. A missing header leaves the whole text as body. */
		function splitSkillMarkdown(markdown) {
			const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(markdown);
			if (match === null) return {
				entries: [],
				body: markdown.trim()
			};
			const entries = [];
			for (const line of (match[1] ?? "").split(/\r?\n/)) {
				const row = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
				if (row === null || row[1] === void 0) continue;
				entries.push({
					key: row[1],
					value: (row[2] ?? "").trim()
				});
			}
			return {
				entries,
				body: markdown.slice(match[0].length).trim()
			};
		}
		/** Drop one layer of matching quotes. Values the Host already flattened stay as written. */
		function plain(value) {
			const trimmed = value.trim();
			return (trimmed.startsWith("\"") && trimmed.endsWith("\"") || trimmed.startsWith("'") && trimmed.endsWith("'")) && trimmed.length >= 2 ? trimmed.slice(1, -1) : trimmed;
		}
		function isBlockStart(line) {
			return /^(#{1,3})\s+/.test(line) || line.startsWith("```") || /^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line) || /^>\s?/.test(line) || /^---\s*$/.test(line);
		}
		/** Inline code, bold, and http(s) links. Everything else stays text, never HTML. */
		function renderInline(text, keyPrefix) {
			const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
			const nodes = [];
			let last = 0;
			let index = 0;
			for (const match of text.matchAll(pattern)) {
				const start = match.index ?? 0;
				if (start > last) nodes.push(text.slice(last, start));
				const id = `${keyPrefix}-${index}`;
				if (match[1] !== void 0) nodes.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: match[1] }, id));
				else if (match[2] !== void 0) nodes.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: match[2] }, id));
				else nodes.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
					href: match[4],
					target: "_blank",
					rel: "noreferrer",
					children: match[3]
				}, id));
				last = start + match[0].length;
				index += 1;
			}
			if (last < text.length) nodes.push(text.slice(last));
			if (nodes.length === 0) nodes.push(text);
			return nodes;
		}
		/** A small, safe subset of markdown: headings, lists, quotes, fences, paragraphs. */
		function renderMarkdown(body) {
			const lines = body.replace(/\r\n/g, "\n").split("\n");
			const blocks = [];
			let index = 0;
			let serial = 0;
			const nextKey = () => `b${serial++}`;
			while (index < lines.length) {
				const line = lines[index] ?? "";
				if (line.trim().length === 0) {
					index += 1;
					continue;
				}
				if (line.startsWith("```")) {
					const code = [];
					index += 1;
					while (index < lines.length && !(lines[index] ?? "").startsWith("```")) {
						code.push(lines[index] ?? "");
						index += 1;
					}
					if (index < lines.length) index += 1;
					blocks.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
						className: "ch-skill-code",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: code.join("\n") })
					}, nextKey()));
					continue;
				}
				const heading = /^(#{1,3})\s+(.*)$/.exec(line);
				if (heading !== null) {
					const level = heading[1]?.length ?? 1;
					const id = nextKey();
					blocks.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
						className: `ch-skill-h ch-skill-h${level}`,
						children: renderInline(heading[2] ?? "", id)
					}, id));
					index += 1;
					continue;
				}
				if (/^---\s*$/.test(line)) {
					blocks.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("hr", { className: "ch-skill-hr" }, nextKey()));
					index += 1;
					continue;
				}
				if (/^[-*]\s+/.test(line)) {
					const items = [];
					while (index < lines.length && /^[-*]\s+/.test(lines[index] ?? "")) {
						items.push((lines[index] ?? "").replace(/^[-*]\s+/, ""));
						index += 1;
					}
					const id = nextKey();
					blocks.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", { children: items.map((item, itemIndex) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: renderInline(item, `${id}-${itemIndex}`) }, `${id}-${itemIndex}`)) }, id));
					continue;
				}
				if (/^\d+\.\s+/.test(line)) {
					const items = [];
					while (index < lines.length && /^\d+\.\s+/.test(lines[index] ?? "")) {
						items.push((lines[index] ?? "").replace(/^\d+\.\s+/, ""));
						index += 1;
					}
					const id = nextKey();
					blocks.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", { children: items.map((item, itemIndex) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: renderInline(item, `${id}-${itemIndex}`) }, `${id}-${itemIndex}`)) }, id));
					continue;
				}
				if (/^>\s?/.test(line)) {
					const parts = [];
					while (index < lines.length && /^>\s?/.test(lines[index] ?? "")) {
						parts.push((lines[index] ?? "").replace(/^>\s?/, ""));
						index += 1;
					}
					const id = nextKey();
					blocks.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("blockquote", {
						className: "ch-skill-quote",
						children: renderInline(parts.join(" "), id)
					}, id));
					continue;
				}
				const paragraph = [];
				while (index < lines.length && (lines[index] ?? "").trim().length > 0 && !isBlockStart(lines[index] ?? "")) {
					paragraph.push((lines[index] ?? "").trim());
					index += 1;
				}
				const id = nextKey();
				blocks.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: renderInline(paragraph.join(" "), id) }, id));
			}
			return blocks;
		}
		/** File location: the name stays visible, the directory truncates. */
		function PathLine({ path, onCopy }) {
			const slash = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"));
			const dir = slash >= 0 ? path.slice(0, slash) : "";
			const base = slash >= 0 ? path.slice(slash + 1) : path;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-path",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "folder" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-path-text",
						title: path,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: base.length > 0 ? base : path }), dir.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: dir }) : null]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ch-mini",
						"aria-label": "复制路径",
						title: "复制路径",
						onClick: onCopy,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "copy" })
					})
				]
			});
		}
		function FlagPills({ entries }) {
			const disable = entries.find((entry) => entry.key === "disable-model-invocation");
			const user = entries.find((entry) => entry.key === "user-invocable");
			if (disable === void 0 && user === void 0) return null;
			const modelOff = disable !== void 0 && plain(disable.value) === "true";
			const userOff = user !== void 0 && plain(user.value) === "false";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-pillrow",
				"aria-label": "文件里的调用设置",
				children: [disable !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: modelOff ? "ch-badge ch-warn" : "ch-badge ch-ok",
					children: modelOff ? "模型不可调用" : "模型可调用"
				}) : null, user !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: userOff ? "ch-badge" : "ch-badge ch-info",
					children: userOff ? "用户不可调用" : "用户可调用"
				}) : null]
			});
		}
		/** The definition tab: read the skill as prose, or switch to the original file. */
		function SkillDoc({ markdown, path, truncated, onCopy }) {
			const [mode, setMode] = (0, react.useState)("read");
			const { entries, body } = splitSkillMarkdown(markdown);
			const description = entries.find((entry) => entry.key === "description");
			const fields = entries.filter((entry) => !HIDDEN_FIELDS.has(entry.key));
			const lead = description === void 0 ? void 0 : plain(description.value);
			const hasLead = lead !== void 0 && lead.length > 0;
			const hasFlags = entries.some((entry) => entry.key === "disable-model-invocation" || entry.key === "user-invocable");
			const hasBody = body.length > 0;
			const preface = hasLead || hasFlags || fields.length > 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-def",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-docbar",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-seg",
							role: "group",
							"aria-label": "定义视图",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": mode === "read",
								className: mode === "read" ? "active" : "",
								onClick: () => setMode("read"),
								children: "阅读"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": mode === "source",
								className: mode === "source" ? "active" : "",
								onClick: () => setMode("source"),
								children: "原文"
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "ch-btn ch-sm",
							onClick: () => onCopy(markdown),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "copy" }), "复制"]
						})]
					}),
					mode === "source" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
						className: "ch-skill-src",
						children: markdown
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-read",
						children: [
							hasLead ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ch-skill-lead",
								children: lead
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FlagPills, { entries }),
							fields.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ch-fm",
								children: fields.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ch-fm-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: FIELD_LABEL[entry.key] ?? entry.key }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: plain(entry.value) })]
								}, entry.key))
							}) : null,
							hasBody ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: preface ? "ch-skill-doc ch-split" : "ch-skill-doc",
								children: renderMarkdown(body)
							}) : null,
							!preface && !hasBody ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ch-skill-lead",
								children: "这份定义是空的。"
							}) : null
						]
					}),
					path !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PathLine, {
						path,
						onCopy: () => onCopy(path)
					}) : null,
					truncated ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "ch-trunc",
						children: "文件比较长，这里只显示前面一部分。"
					}) : null
				]
			});
		}
		//#endregion
		//#region src/shell/components/Drawer.tsx
		/**
		* The right-hand detail drawer. MCP shows overview/config/scope/tools; Skill
		* shows overview/definition/scope. Status text and diagnostics come straight
		* from the Host snapshot.
		*/
		/** One key/value row. */
		function Kv({ term, children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: term }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children })] });
		}
		/** Parse a JSON object of string values, e.g. `env` or `headers`. */
		function parseRecord(text, label) {
			if (text.trim().length === 0) return {};
			const value = JSON.parse(text);
			if (value === null || typeof value !== "object" || Array.isArray(value)) throw new Error(`${label} 必须是 JSON 对象`);
			const output = {};
			for (const [key, entry] of Object.entries(value)) {
				if (typeof entry !== "string") throw new Error(`${label}.${key} 必须是字符串`);
				output[key] = entry;
			}
			return output;
		}
		/**
		* Editable form for one inserted MCP row. The Host hands back placeholders (or
		* masks without a credentials service), so saving an untouched form keeps the
		* credential working.
		*/
		function McpEditor({ name, store }) {
			const [draft, setDraft] = (0, react.useState)(null);
			const [loadError, setLoadError] = (0, react.useState)(null);
			const [formError, setFormError] = (0, react.useState)(null);
			const [saving, setSaving] = (0, react.useState)(false);
			const [reload, setReload] = (0, react.useState)(0);
			const [transport, setTransport] = (0, react.useState)("stdio");
			const [command, setCommand] = (0, react.useState)("");
			const [argsText, setArgsText] = (0, react.useState)("");
			const [envText, setEnvText] = (0, react.useState)("{}");
			const [cwd, setCwd] = (0, react.useState)("");
			const [url, setUrl] = (0, react.useState)("");
			const [headersText, setHeadersText] = (0, react.useState)("{}");
			(0, react.useEffect)(() => {
				let active = true;
				setDraft(null);
				setLoadError(null);
				store.mcpDraft(name).then((value) => {
					if (!active) return;
					setDraft(value);
					setTransport(value.transport);
					const config = value.config;
					setCommand(typeof config.command === "string" ? config.command : "");
					setArgsText(Array.isArray(config.args) ? config.args.filter((part) => typeof part === "string").join("\n") : "");
					setEnvText(JSON.stringify(config.env ?? {}, null, 2));
					setCwd(typeof config.cwd === "string" ? config.cwd : "");
					setUrl(typeof config.url === "string" ? config.url : "");
					setHeadersText(JSON.stringify(config.headers ?? {}, null, 2));
				}, (error) => {
					if (active) setLoadError(error instanceof Error ? error.message : "读取配置失败");
				});
				return () => {
					active = false;
				};
			}, [
				name,
				store,
				reload
			]);
			const save = () => {
				setFormError(null);
				let input;
				try {
					const args = argsText.split("\n").map((part) => part.trim()).filter((part) => part.length > 0);
					input = transport === "stdio" ? {
						name,
						transport,
						command: command.trim(),
						args,
						env: parseRecord(envText, "env"),
						...cwd.trim().length === 0 ? {} : { cwd: cwd.trim() }
					} : {
						name,
						transport,
						url: url.trim(),
						headers: parseRecord(headersText, "headers")
					};
				} catch (error) {
					setFormError(error instanceof Error ? error.message : "配置格式不正确");
					return;
				}
				setSaving(true);
				store.updateMcp(name, input).then(() => {
					setReload((value) => value + 1);
				}, () => {}).finally(() => setSaving(false));
			};
			if (loadError !== null) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-errorbar",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "alert" }), loadError]
			});
			if (draft === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-loading",
				style: { padding: "30px 0" },
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: "ch-spinner" }), "正在读取配置…"]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					className: "ch-field",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "传输方式" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
						className: "ch-select2",
						value: transport,
						onChange: (event) => setTransport(event.target.value === "streamable-http" ? "streamable-http" : "stdio"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "stdio",
							children: "stdio（本地命令）"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "streamable-http",
							children: "Streamable HTTP"
						})]
					})]
				}),
				transport === "stdio" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "ch-field",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "命令" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: "ch-input",
							value: command,
							onChange: (event) => setCommand(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "ch-field",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "参数（每行一个）" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
							className: "ch-textarea",
							value: argsText,
							onChange: (event) => setArgsText(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "ch-field",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "环境变量（JSON）" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
							className: "ch-textarea",
							value: envText,
							onChange: (event) => setEnvText(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "ch-field",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "工作目录（可选）" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: "ch-input",
							value: cwd,
							onChange: (event) => setCwd(event.target.value)
						})]
					})
				] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					className: "ch-field",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "URL" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						className: "ch-input",
						value: url,
						onChange: (event) => setUrl(event.target.value)
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					className: "ch-field",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "请求头（JSON）" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
						className: "ch-textarea",
						value: headersText,
						onChange: (event) => setHeadersText(event.target.value)
					})]
				})] }),
				formError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-errorbar",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "alert" }), formError]
				}) : null,
				draft.credentialFields.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
					className: "ch-faint",
					style: { fontSize: 11.5 },
					children: [
						"凭据字段 ",
						draft.credentialFields.join("、"),
						" 以占位符保存；保持原样不会丢失已存凭据。"
					]
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ch-code-bar",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "ch-btn ch-sm ch-primary",
						disabled: saving,
						onClick: save,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "check" }), saving ? "保存中…" : "保存配置"]
					})
				})
			] });
		}
		/** One agent row in the install-scope matrix. */
		function ScopeRow({ agent, item, pending, store }) {
			const on = item.installedScopes.includes(agent.id);
			const skill = item.kind === "skill";
			const externalUninstall = skill && agent.id !== "dsh" && on && !pending && canRemoveFrom(item, agent.id);
			const writable = agent.id === "dsh" && agent.writable && !pending && (!on || !skill || item.managed.canRemove) || externalUninstall;
			const label = agent.id === "dsh" ? on ? skill && !item.managed.canRemove ? uninstallBlockedReason(item) : `从 ${agent.name} 卸载` : `安装到 ${agent.name}` : externalUninstall ? `从 ${agent.name} 卸载` : on && skill ? uninstallBlockedReason(item, agent.id) : READ_ONLY_HINT;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-matrix-row",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
						className: "ch-dot",
						style: { "--ch-agent": agent.color }
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							minWidth: 0,
							flex: 1
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {
								style: { fontWeight: 600 },
								children: agent.name
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ch-faint",
								style: { fontSize: 11 },
								children: agent.sub
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: on ? "ch-state on" : "ch-state",
						children: on ? "已安装" : "未安装"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: writable ? `ch-textbtn${on ? " ch-quiet-danger" : ""}` : "ch-mini",
						disabled: !writable,
						"aria-label": label,
						title: label,
						onClick: () => {
							if (!writable) return;
							if (on) store.openUninstall(item.key, agent.id === "dsh" ? void 0 : agent.id);
							else store.installKey(item.key);
						},
						children: writable ? on ? "卸载" : "安装" : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: on ? "check" : "plus" })
					})
				]
			});
		}
		/** Failure, credential and "not in DSH" notes shared by both overviews. */
		function StatusNotes({ item, installed, ownerName }) {
			const detail = diagnostic(item);
			const waiting = item.status === "failed" || item.status === "reconnecting" || item.status === "waiting-auth" || item.status === "waiting-credential";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				detail !== void 0 && waiting ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-impact",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: item.status === "failed" ? "alert" : "shield" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [item.status === "failed" ? "最近一次失败：" : statusLabel(item), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ch-mono",
						style: { marginLeft: 4 },
						children: detail
					})] })]
				}) : null,
				item.needsCredential ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-impact",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "shield" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: "该服务器需要凭据。配置中的敏感值始终以掩码显示，明文不会进入页面或导出。" })]
				}) : null,
				!installed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-impact",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "info" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: item.kind === "skill" ? canUninstall(item) ? `这项能力当前只在 ${ownerName ?? item.sourceLabel} 中安装。可以卸载这一份 Skill；该 Agent 的 MCP 配置仍只读。` : `这项能力当前只在 ${ownerName ?? item.sourceLabel} 中安装。${uninstallBlockedReason(item)}` : `这项能力当前只在 ${ownerName ?? item.sourceLabel} 中安装。${DSH_ONLY_HINT}。` })]
				}) : null
			] });
		}
		/** One plain sentence for the model catalog. The raw note is written for the card badge. */
		function catalogSentence(item, note) {
			switch (note.label) {
				case "模型不可调用": return `模型不会自动选用它。只有输入 /${item.name} 时，正文才会进入对话。`;
				case "已停用": return "已停用，模型在对话里看不到它。";
				case "来源已失效": return "这份技能已经不在了，模型看不到它。";
				case "停用未挡住":
				case "停用未生效": return "页面上记为停用，但模型目录里仍然有它。";
				default: return note.listed ? "模型可以在对话里选用它。" : note.detail;
			}
		}
		/** Skill overview: what it does, who can call it, then this agent's own path. */
		function SkillOverview({ item, place, places, ownerName, showCatalog, onCopy }) {
			const facts = place.skill ?? item.skill;
			const catalog = showCatalog ? skillCatalogNote(item) : void 0;
			const hint = catalog === void 0 ? void 0 : catalogSentence(item, catalog);
			const modelOn = facts?.modelInvocable === true;
			const userOn = facts?.userInvocable === true;
			const several = places.length > 1;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-read",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ch-skill-lead",
							children: item.description.length > 0 ? item.description : "暂无描述"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-pillrow",
							"aria-label": "调用方式",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: modelOn ? "ch-badge ch-ok" : "ch-badge ch-warn",
								children: modelOn ? "模型可调用" : "模型不可调用"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: userOn ? "ch-badge ch-info" : "ch-badge",
								children: userOn ? "用户可调用" : "用户不可调用"
							})]
						}),
						hint !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ch-hintline",
							children: hint
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
							className: "ch-kv ch-facts",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kv, {
									term: "标识",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ch-mono",
										children: item.key
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Kv, {
									term: "来源",
									children: [several ? places.map((entry) => entry.sourceLabel).join(" · ") : place.sourceLabel || place.source || "—", !several && ownerName !== void 0 && ownerName !== place.sourceLabel ? ` · ${ownerName}` : ""]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kv, {
									term: "最近更新",
									children: updatedText(item)
								})
							]
						})
					]
				}),
				places.map((entry) => entry.target.length === 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [several ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "ch-faint",
					style: {
						fontSize: 11.5,
						margin: "12px 0 0"
					},
					children: entry.sourceLabel
				}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PathLine, {
					path: entry.target,
					onCopy: () => onCopy(entry.target)
				})] }, entry.agent)),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatusNotes, {
					item,
					installed: inDsh(item),
					...ownerName === void 0 ? {} : { ownerName }
				})
			] });
		}
		/** The drawer for one selected capability. */
		function Drawer({ state, store, width = 468 }) {
			const item = selectSelected(state);
			const open = state.drawerOpen && item !== void 0;
			const mounted = usePresence(open, 240);
			const ref = (0, react.useRef)(null);
			useFocusTrap(open, ref);
			const [content, setContent] = (0, react.useState)(null);
			const [contentError, setContentError] = (0, react.useState)(null);
			const skill = item?.kind === "skill";
			const tab = skill && state.drawerTab === "tools" ? "overview" : state.drawerTab;
			const name = item?.name;
			const places = skill && item !== void 0 ? skillPathsFor(item, state.filter) : [];
			const place = places[0];
			const contentAgent = place !== void 0 && place.agent !== "dsh" ? place.agent : void 0;
			(0, react.useEffect)(() => {
				setContent(null);
				setContentError(null);
			}, [name, tab]);
			(0, react.useEffect)(() => {
				if (item === void 0 || item.kind !== "skill" || tab !== "config") return;
				let active = true;
				setContent(null);
				setContentError(null);
				(contentAgent === void 0 ? store.skillContent(item.name) : store.skillContent(item.name, contentAgent)).then((value) => {
					if (active) setContent(value);
				}, (error) => {
					if (active) setContentError(error instanceof Error ? error.message : "读取定义失败");
				});
				return () => {
					active = false;
				};
			}, [
				item,
				tab,
				store,
				contentAgent
			]);
			if (!mounted || item === void 0) return null;
			const agents = state.snapshot?.agents ?? [];
			const byId = agentsById(state.snapshot);
			const installed = inDsh(item);
			const pending = state.pending.has(item.key);
			const totalTools = item.toolCount ?? item.tools.length;
			const agentForOwner = byId.get(place?.agent ?? item.owner);
			const headerSource = place === void 0 ? sourceText(item) : places.length === 1 ? place.sourceLabel : places.map((entry) => entry.sourceLabel).join(" · ");
			const copy = (text) => {
				copyText(text).then((ok) => store.toast(ok ? "已复制到剪贴板" : "复制失败，请手动选择", ok ? "ok" : "error"));
			};
			const tabs = skill ? [
				["overview", "概览"],
				["config", "定义"],
				["scope", "安装范围"]
			] : [
				["overview", "概览"],
				["config", "配置"],
				["scope", "安装范围"],
				["tools", `工具 (${totalTools})`]
			];
			const listed = agents.filter((agent) => agent.id === "dsh" || agent.available || item.installedScopes.includes(agent.id));
			const hiddenAgents = agents.length - listed.length;
			const matrix = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-matrix",
				children: [listed.map((agent) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScopeRow, {
					agent,
					item,
					pending,
					store
				}, agent.id)), hiddenAgents > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
					className: "ch-matrix-note",
					children: [
						"另外 ",
						hiddenAgents,
						" 个 Agent 在本机没有配置，不在这里列出。"
					]
				}) : null]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("aside", {
				ref,
				className: open ? "ch-drawer show" : "ch-drawer",
				style: { "--ch-drawer-w": `${width}px` },
				role: "dialog",
				"aria-modal": open,
				"aria-label": "能力详情",
				"aria-hidden": !open,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-drawer-head",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-row",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Avatar, {
									name: item.name,
									skill
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ch-drawer-id",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ch-titleline",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: item.name }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatusBadge, { item })]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ch-sub",
										children: [
											skill ? "Skill" : "MCP 服务器",
											" · ",
											headerSource
										]
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ch-icon-btn ch-ghost ch-close",
									"aria-label": "关闭",
									onClick: () => store.closeDrawer(),
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "close" })
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "ch-tabs",
							role: "tablist",
							children: tabs.map(([value, label]) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": tab === value,
								className: tab === value ? "active" : "",
								onClick: () => store.setDrawerTab(value),
								children: label
							}, value))
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-drawer-body",
						children: [
							tab === "overview" ? skill && place !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkillOverview, {
								item,
								place,
								places,
								showCatalog: place.agent === "dsh",
								onCopy: copy,
								...agentForOwner === void 0 ? {} : { ownerName: agentForOwner.name }
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Section, {
									title: "状态",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
										className: "ch-kv",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kv, {
												term: "运行状态",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatusBadge, { item })
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kv, {
												term: "标识",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "ch-mono",
													children: item.key
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kv, {
												term: "连接方式",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "ch-mono",
													children: item.target || "—"
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kv, {
												term: "工具数量",
												children: item.toolCountKnown ? `${totalTools} 个` : "未探测"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kv, {
												term: "最近更新",
												children: updatedText(item)
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Kv, {
												term: "来源",
												children: [item.sourceLabel || item.source || "—", agentForOwner !== void 0 && agentForOwner.name !== item.sourceLabel ? ` · ${agentForOwner.name}` : ""]
											})
										]
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Section, {
									title: "说明",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "ch-prose",
										children: item.description.length > 0 ? item.description : "暂无描述"
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatusNotes, {
									item,
									installed,
									...agentForOwner === void 0 ? {} : { ownerName: agentForOwner.name }
								})
							] }) : null,
							tab === "config" ? skill ? contentError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-errorbar",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "alert" }), contentError]
							}) : content === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-loading",
								style: { padding: "48px 0" },
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: "ch-spinner" }), "正在读取定义…"]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkillDoc, {
								markdown: content.markdown,
								truncated: content.truncated,
								onCopy: copy,
								...content.path === void 0 ? {} : { path: content.path }
							}) : item.managed.canEdit ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Section, {
								title: "服务器配置",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpEditor, {
									name: item.name,
									store
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Section, {
								title: "写入位置",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									style: {
										fontSize: 12.5,
										color: "var(--ch-muted)",
										margin: 0
									},
									children: [
										state.snapshot?.profilePatchPath ?? "cordis.patch.yml",
										" → ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ch-mono",
											children: "insert"
										}),
										" 补丁行，保存后由 profile 热重载接管。"
									]
								})
							})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Section, {
								title: "服务器配置",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
									className: "ch-code",
									children: JSON.stringify(item.config ?? {}, null, 2)
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ch-code-bar",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "ch-btn ch-sm",
										onClick: () => copy(JSON.stringify(item.config ?? {}, null, 2)),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "copy" }), "复制（凭据用占位符）"]
									})
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Section, {
								title: "写入位置",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									style: {
										fontSize: 12.5,
										color: "var(--ch-muted)",
										margin: 0
									},
									children: [
										state.snapshot?.profilePatchPath ?? "cordis.patch.yml",
										" → ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ch-mono",
											children: "insert"
										}),
										" 补丁行，保存后由 profile 热重载接管。"
									]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									className: "ch-faint",
									style: {
										fontSize: 11.5,
										marginTop: 8
									},
									children: [
										"来源只读：",
										item.managed.readOnlyReason ?? "capability-hub 只写入 DSH；其它 Agent 仅只读展示",
										"。"
									]
								})]
							})] }) : null,
							tab === "scope" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Section, {
								title: "安装位置",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ch-scope-lead",
									children: "同名能力在每个 Agent 里各自生效。安装只写入 DeepSeek Harness。用户安装的 Skill 可以从对应 Agent 卸载，DSH Bundled 和各 Agent 自带的内置技能除外；其它 Agent 的 MCP 配置只读。"
								}), matrix]
							}) : null,
							tab === "tools" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Section, {
								title: "已注册工具",
								children: item.tools.length > 0 ? item.tools.map((tool) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ch-tool-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: tool.name }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: tool.description })]
								}, tool.name)) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ch-muted",
									style: { fontSize: 12.5 },
									children: item.toolCountKnown ? "连接成功但暂未发现工具。" : "未探测（只读来源不启动进程）。"
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Section, {
								title: "工具命名",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
									className: "ch-code",
									children: `mcp__${targetId(item)}__<tool>`
								})
							})] }) : null
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-drawer-foot",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "ch-btn ch-ghost",
								disabled: true,
								title: DSH_ONLY_HINT,
								"aria-label": `安装到其它 Agent（${DSH_ONLY_HINT}）`,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "bridge" }), "安装到其它 Agent"]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "ch-btn",
								disabled: !item.managed.canRestart || pending,
								title: item.kind === "skill" ? "重新扫描 Skill 目录" : item.managed.canRestart ? "重启连接" : DSH_ONLY_HINT,
								onClick: () => {
									store.restart(item);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "refresh" }), "重启"]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "ch-btn ch-danger",
								disabled: !canUninstall(item) || pending,
								title: canUninstall(item) ? "卸载" : uninstallBlockedReason(item),
								onClick: () => store.openUninstall(item.key),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "trash" }), "卸载"]
							})
						]
					})
				]
			});
		}
		//#endregion
		//#region src/shared/limits.ts
		/**
		* Upload bounds shared by the Web Client and the Host. The picker refuses an
		* oversized file before reading it; the Host re-checks the decoded bytes so a
		* hand-written Remote call cannot bypass the limit.
		*/
		/** Largest compressed skill archive accepted from one upload. */
		const MAX_SKILL_ARCHIVE_BYTES = 50 * 1024 * 1024;
		/** Archive names the picker offers and the Host accepts. */
		const SKILL_ARCHIVE_EXTENSIONS = [
			".zip",
			".tar.gz",
			".tgz",
			".tar"
		];
		/**
		* Whether a file name ends with a supported archive extension.
		* @param name - uploaded file name.
		* @returns true for zip / tar / tar.gz / tgz.
		*/
		function isSkillArchiveName(name) {
			const lower = name.trim().toLowerCase();
			return SKILL_ARCHIVE_EXTENSIONS.some((extension) => lower.endsWith(extension));
		}
		//#endregion
		//#region src/shell/components/Dialogs.tsx
		/**
		* The dialogs: install (paste/discover/skill/catalog), uninstall confirmation,
		* activity log and the recycle bin. A closed dialog stays mounted for its
		* 180ms exit transition.
		*/
		/** Copy hint per install tab. */
		const HINTS = {
			paste: "仅本机写入，不会上传配置",
			discover: "只复制配置结构，凭据使用占位符",
			skill: "安装到 $DSH_HOME/skills/<name>，失败会清理临时目录",
			catalog: "内置索引随包发布，不访问网络"
		};
		const TAB_LABELS = {
			paste: "粘贴配置",
			skill: "本地 / 压缩包",
			discover: "本机发现",
			catalog: "内置索引"
		};
		/** Human-readable upload size. */
		function formatBytes(bytes) {
			if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
			return `${Math.max(1, Math.round(bytes / 1024))} KB`;
		}
		/** Read one browser File as standard base64, in chunks to stay off the call stack. */
		async function fileToBase64(file) {
			const bytes = new Uint8Array(await file.arrayBuffer());
			let binary = "";
			const chunkSize = 32768;
			for (let offset = 0; offset < bytes.length; offset += chunkSize) binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
			return btoa(binary);
		}
		/** The fixed target picker. */
		function TargetPicker() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 10,
					marginBottom: 14,
					flexWrap: "wrap"
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ch-muted",
						style: { fontSize: 12.5 },
						children: "安装到"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
						className: "ch-select2",
						style: {
							width: "auto",
							minWidth: 230
						},
						value: "dsh",
						disabled: true,
						"aria-label": "安装目标（固定为 DeepSeek Harness）",
						title: DSH_ONLY_HINT,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "dsh",
							children: "DeepSeek Harness（唯一可写目标）"
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ch-faint",
						style: { fontSize: 11.5 },
						children: DSH_ONLY_HINT
					})
				]
			});
		}
		/** Install dialog with all four sources. State stays inside the dialog. */
		function InstallDialog({ state, store }) {
			const kind = state.installKind;
			const tab = state.installTab;
			const only = state.modal?.kind === "install" ? state.modal.only : void 0;
			const [busy, setBusy] = (0, react.useState)(false);
			const [text, setText] = (0, react.useState)("");
			const [preview, setPreview] = (0, react.useState)(null);
			const [checked, setChecked] = (0, react.useState)(/* @__PURE__ */ new Set());
			const [parseError, setParseError] = (0, react.useState)(null);
			const [parsing, setParsing] = (0, react.useState)(false);
			const [skillName, setSkillName] = (0, react.useState)("");
			const [skillPath, setSkillPath] = (0, react.useState)("");
			const [skillMode, setSkillMode] = (0, react.useState)("path");
			const [skillError, setSkillError] = (0, react.useState)(null);
			const [archive, setArchive] = (0, react.useState)(null);
			const [dragging, setDragging] = (0, react.useState)(false);
			const archiveInput = (0, react.useRef)(null);
			const [catalog, setCatalog] = (0, react.useState)(null);
			const [catalogError, setCatalogError] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				if (text.trim().length === 0) {
					setPreview(null);
					setParseError(null);
					setParsing(false);
					return;
				}
				let active = true;
				setParsing(true);
				const timer = setTimeout(() => {
					store.parseMcpConfig(text).then((value) => {
						if (!active) return;
						setPreview(value);
						setParseError(null);
						setChecked(new Set(value.items.map((_item, index) => index)));
						setParsing(false);
					}, (error) => {
						if (!active) return;
						setPreview(null);
						setParseError(errorText(error));
						setParsing(false);
					});
				}, 300);
				return () => {
					active = false;
					clearTimeout(timer);
				};
			}, [text, store]);
			const discovered = (0, react.useMemo)(() => {
				return {
					items: (state.snapshot?.items ?? []).filter((item) => !inDsh(item) && item.kind === kind && (only === void 0 || item.key === only)),
					agents: new Map((state.snapshot?.agents ?? []).map((agent) => [agent.id, agent]))
				};
			}, [
				state.snapshot,
				only,
				kind
			]);
			const catalogItems = (0, react.useMemo)(() => catalog?.filter((entry) => entry.kind === kind) ?? null, [catalog, kind]);
			const kindLabel = kind === "mcp" ? "MCP" : "Skill";
			(0, react.useEffect)(() => {
				if (tab !== "catalog" || catalog !== null) return;
				let active = true;
				store.listCatalog().then((value) => {
					if (active) setCatalog(value);
				}, (error) => {
					if (active) setCatalogError(errorText(error));
				});
				return () => {
					active = false;
				};
			}, [
				tab,
				catalog,
				store
			]);
			const sample = `{
  "mcpServers": {
    "browser-use": { "command": "npx", "args": ["-y", "@browser-use/mcp"] },
    "docs": { "url": "https://example.com/mcp" }
  }
}`;
			const submitPaste = () => {
				if (preview === null) {
					store.toast("请先粘贴并解析配置", "error");
					return;
				}
				if (checked.size === 0) {
					store.toast("请先勾选至少一项配置", "error");
					return;
				}
				setBusy(true);
				store.installParsed(preview.token, [...checked].sort((a, b) => a - b)).finally(() => setBusy(false));
			};
			const chooseArchive = (file) => {
				if (!isSkillArchiveName(file.name)) {
					store.toast(`仅支持 ${SKILL_ARCHIVE_EXTENSIONS.join(" / ")} 压缩包`, "error");
					return;
				}
				if (file.size > 52428800) {
					store.toast(`压缩包超过 ${formatBytes(MAX_SKILL_ARCHIVE_BYTES)}`, "error");
					return;
				}
				setArchive(file);
				setSkillError(null);
			};
			const submitSkill = () => {
				const name = skillName.trim();
				if (name.length > 0 && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
					store.toast("技能名称需为 kebab-case，例如 pdf-reader；也可以留空", "error");
					return;
				}
				const named = name.length === 0 ? {} : { name };
				const failed = (error) => {
					setSkillError(errorText(error));
				};
				setSkillError(null);
				if (skillMode === "archive") {
					if (archive === null) {
						store.toast("请先选择压缩包", "error");
						return;
					}
					setBusy(true);
					fileToBase64(archive).then((data) => store.installSkillArchive({
						...named,
						fileName: archive.name,
						data
					}), (error) => {
						store.toast(`读取压缩包失败：${errorText(error)}`, "error");
						throw error;
					}).catch(failed).finally(() => setBusy(false));
					return;
				}
				const value = skillPath.trim();
				if (value.length === 0) {
					store.toast("请填写目录、SKILL.md 或 Git 地址", "error");
					return;
				}
				const kind = /^(https?:\/\/|ssh:\/\/|git@[^:]+:)/i.test(value) ? "git" : value.endsWith(".md") ? "file" : "directory";
				setBusy(true);
				store.installSkill({
					...named,
					source: {
						kind,
						value
					}
				}).catch(failed).finally(() => setBusy(false));
			};
			const submit = () => {
				if (tab === "paste") submitPaste();
				else if (tab === "discover") {
					if (discovered.items.length === 0) {
						store.toast(`没有可引入的 ${kindLabel}`, "error");
						return;
					}
					setBusy(true);
					store.installAll(discovered.items.map((item) => item.key)).finally(() => setBusy(false));
				} else if (tab === "skill") submitSkill();
				else store.closeModal();
			};
			const primaryDisabled = tab === "paste" ? preview === null || checked.size === 0 || parsing || busy : tab === "discover" ? discovered.items.length === 0 || busy : tab === "catalog" ? busy : busy;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-head",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: "安装能力" }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "只写入 DeepSeek Harness；其它 Agent 仅只读展示。" }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-seg",
							role: "group",
							"aria-label": "安装类型",
							style: { marginTop: 12 },
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": kind === "skill",
								className: kind === "skill" ? "active" : "",
								disabled: only !== void 0 && kind !== "skill",
								onClick: () => store.setInstallKind("skill"),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "spark" }), "Skill"]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": kind === "mcp",
								className: kind === "mcp" ? "active" : "",
								disabled: only !== void 0 && kind !== "mcp",
								onClick: () => store.setInstallKind("mcp"),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "terminal" }), "MCP"]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "ch-tabs",
							role: "tablist",
							children: INSTALL_TABS[kind].map((value) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": tab === value,
								className: tab === value ? "active" : "",
								onClick: () => store.setInstallTab(value),
								children: TAB_LABELS[value]
							}, value))
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-body",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TargetPicker, {}),
						tab === "paste" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-format-note",
								children: [
									"支持 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "mcpServers" }),
									"、",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "servers" }),
									"、",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "mcp" }),
									" / ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "mcp.servers" }),
									"、 Codex / Grok 的 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "mcp_servers" }),
									"（TOML），以及 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "httpUrl" }),
									"。凭据字段自动掩码。"
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ch-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "粘贴 MCP 配置" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
									className: "ch-textarea",
									"data-ch-autofocus": true,
									value: text,
									placeholder: "{ \"mcpServers\": { \"my-server\": { \"command\": \"npx\", \"args\": [\"-y\", \"pkg\"] } } }",
									onChange: (event) => setText(event.target.value)
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-linkline",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ch-textbtn",
									onClick: () => setText(sample),
									children: "填入示例"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "· 自动识别格式与多个服务器" })]
							}),
							parseError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-errorbar",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "alert" }), parseError]
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-preview",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ch-ph",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "解析预览" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: parsing ? "解析中…" : `${preview?.items.length ?? 0} 项` })]
								}), preview === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ch-pick ch-faint",
									children: "粘贴配置后，这里会列出识别到的服务器。"
								}) : preview.items.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ch-pick ch-faint",
									children: "未识别到 MCP 配置。请检查格式后重新粘贴。"
								}) : preview.items.map((item, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: "ch-pick",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: checked.has(index),
											onChange: (event) => {
												setChecked((current) => {
													const next = new Set(current);
													if (event.target.checked) next.add(index);
													else next.delete(index);
													return next;
												});
											}
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ch-pname",
											children: item.name
										}),
										item.exists ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ch-badge ch-off",
											children: "已存在"
										}) : null,
										item.needsCredential ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ch-badge ch-warn",
											children: "需要凭据"
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ch-badge",
											children: item.transport === "stdio" ? "stdio" : "HTTP"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ch-pmeta ch-mono",
											children: item.target
										})
									]
								}, `${item.name}-${index}`))]
							}),
							preview !== null && preview.warnings.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ch-format-note",
								style: { marginTop: 10 },
								children: preview.warnings.map((warning) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: warning }, warning))
							}) : null
						] }) : null,
						tab === "discover" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-format-note",
							children: [only !== void 0 ? "仅搬运所选能力。" : kind === "mcp" ? "扫描本机各 Agent 的 MCP 配置，列出 DSH 尚未安装的服务器。重复项已折叠。" : "扫描本机各 Agent 的 Skill 目录，列出 DSH 尚未安装的技能。重复项已折叠。", kind === "mcp" ? "凭据使用占位符，不复制明文。" : ""]
						}), discovered.items.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-empty",
							style: { padding: 30 },
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ch-em-ico",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "search" })
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h3", { children: ["没有可引入的 ", kindLabel] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", { children: [
									"其它 Agent 中的 ",
									kindLabel,
									" 都已经装到 DSH 了。"
								] })
							]
						}) : discovered.items.map((item) => {
							const agent = discovered.agents.get(item.owner);
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-cand",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
										className: "ch-dot",
										style: { ["--ch-agent"]: agent?.color ?? colorFor(item.name) }
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ch-grow",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: item.name }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
											agent?.name ?? item.sourceLabel,
											" ·",
											" ",
											item.kind === "mcp" ? item.transport === "streamable-http" ? "HTTP" : "stdio" : item.skill?.source ?? "Skill"
										] })]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ch-btn ch-sm",
										disabled: state.pending.has(item.key),
										onClick: () => {
											store.installKey(item.key);
										},
										children: "引入"
									})
								]
							}, item.key);
						})] }) : null,
						tab === "skill" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-format-note",
								children: [
									"Skill 是一个包含 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "SKILL.md" }),
									" 的目录、一个 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: ".md" }),
									" 文件，或 zip / tar.gz / tgz / tar 压缩包。 安装名取自 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "SKILL.md" }),
									" frontmatter 的 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "name" }),
									"；Git 地址只接受 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "https://" }),
									"、",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "ssh://" }),
									" 与 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "git@host:path" }),
									"。"
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-seg",
								role: "group",
								"aria-label": "Skill 来源",
								style: { marginBottom: 14 },
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": skillMode === "path",
									className: skillMode === "path" ? "active" : "",
									onClick: () => {
										setSkillMode("path");
										setSkillError(null);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "folder" }), "目录 / Git"]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": skillMode === "archive",
									className: skillMode === "archive" ? "active" : "",
									onClick: () => {
										setSkillMode("archive");
										setSkillError(null);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "clip" }), "上传压缩包"]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ch-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "技能名称（可选，填写时需与 SKILL.md 中的 name 一致）" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ch-input",
									"data-ch-autofocus": true,
									placeholder: "留空则使用 SKILL.md 中的 name",
									value: skillName,
									onChange: (event) => {
										setSkillName(event.target.value);
										setSkillError(null);
									}
								})]
							}),
							skillMode === "path" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ch-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "本地目录 / Git 地址 / SKILL.md 路径" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ch-input",
									placeholder: "~/.claude/skills/pdf-reader",
									value: skillPath,
									onChange: (event) => {
										setSkillPath(event.target.value);
										setSkillError(null);
									}
								})]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-field",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "压缩包" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: dragging ? "ch-drop over" : "ch-drop",
										role: "button",
										tabIndex: 0,
										"aria-label": "选择或拖入 Skill 压缩包",
										onClick: () => archiveInput.current?.click(),
										onKeyDown: (event) => {
											if (event.target !== event.currentTarget) return;
											if (event.key === "Enter" || event.key === " ") {
												event.preventDefault();
												archiveInput.current?.click();
											}
										},
										onDragOver: (event) => {
											event.preventDefault();
											setDragging(true);
										},
										onDragLeave: () => setDragging(false),
										onDrop: (event) => {
											event.preventDefault();
											setDragging(false);
											const file = event.dataTransfer.files[0];
											if (file !== void 0) chooseArchive(file);
										},
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
												name: archive === null ? "clip" : "check",
												size: 19
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "ch-grow",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: archive === null ? "点击选择或拖入压缩包" : archive.name }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: archive === null ? `支持 ${SKILL_ARCHIVE_EXTENSIONS.join(" / ")}，最大 ${formatBytes(MAX_SKILL_ARCHIVE_BYTES)}` : `${formatBytes(archive.size)} · 解压后必须包含 SKILL.md，且只包含一个 Skill` })]
											}),
											archive === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "ch-textbtn",
												onClick: (event) => {
													event.stopPropagation();
													setArchive(null);
													setSkillError(null);
												},
												children: "移除"
											})
										]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										ref: archiveInput,
										type: "file",
										accept: SKILL_ARCHIVE_EXTENSIONS.join(","),
										style: { display: "none" },
										onChange: (event) => {
											const file = event.target.files?.[0];
											if (file !== void 0) chooseArchive(file);
											event.target.value = "";
										}
									})
								]
							}),
							skillError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-errorbar",
								role: "alert",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "alert" }),
									"安装失败：",
									skillError
								]
							}) : null
						] }) : null,
						tab === "catalog" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ch-format-note",
								children: "内置索引随包发布，安装走本机安装管线，不访问网络、不执行索引中的脚本。"
							}),
							catalogError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-errorbar",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "alert" }), catalogError]
							}) : null,
							catalogItems === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-loading",
								style: { padding: "30px 0" },
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: "ch-spinner" }), "正在读取内置索引…"]
							}) : catalogItems.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-empty",
								style: { padding: 30 },
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "ch-em-ico",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "folder" })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h3", { children: ["索引中没有 ", kindLabel] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", { children: [
										"随包发布的 catalog.json 中没有 ",
										kindLabel,
										" 条目。"
									] })
								]
							}) : catalogItems.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-cand",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: entry.kind === "skill" ? "ch-avatar ch-skill" : "ch-avatar",
										style: {
											["--ch-av"]: colorFor(entry.name),
											width: 32,
											height: 32,
											fontSize: 13,
											borderRadius: 8
										},
										"aria-hidden": "true",
										children: initialOf(entry.name)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ch-grow",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: entry.name }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
											entry.description,
											" · ",
											entry.kind.toUpperCase(),
											entry.transport === void 0 ? "" : ` · ${entry.transport === "stdio" ? "stdio" : "HTTP"}`,
											entry.installs === void 0 ? "" : ` · ${entry.installs} 次安装`
										] })]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ch-btn ch-sm",
										disabled: busy,
										onClick: () => {
											setBusy(true);
											store.installCatalog([entry.name]).finally(() => setBusy(false));
										},
										children: "安装"
									})
								]
							}, `${entry.kind}:${entry.name}`))
						] }) : null
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-foot",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "ch-hint",
							children: tab === "discover" && kind === "skill" ? "复制到 $DSH_HOME/skills，不改动原目录" : tab === "skill" && skillMode === "archive" ? "压缩包在 Host 临时目录中解压，完成后自动清理" : HINTS[tab]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ch-btn",
							onClick: () => store.closeModal(),
							children: "取消"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "ch-btn ch-primary",
							disabled: primaryDisabled,
							onClick: submit,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "plus" }), tab === "discover" ? "引入全部" : tab === "skill" ? "安装" : tab === "catalog" ? "完成" : "安装所选"]
						})
					]
				})
			] });
		}
		/** Join agent names the way a sentence would: A、B 和 C. */
		function joinNames(names) {
			if (names.length <= 1) return names[0] ?? "";
			if (names.length === 2) return `${names[0]} 和 ${names[1]}`;
			return `${names.slice(0, -1).join("、")} 和 ${names[names.length - 1]}`;
		}
		/**
		* Yellow impact note. Name the other copies that stay, and mention tools only
		* when this server actually exposes some in DeepSeek Harness.
		*/
		function uninstallImpact(item, agents, external, agentName) {
			if (item.kind === "skill" && capabilityReach(item) === "global") {
				const readers = item.installedScopes.filter((id) => id !== "dsh").map((id) => agents.find((agent) => agent.id === id)?.name ?? id);
				return `不在 DeepSeek Harness 的技能目录中。文件在所有 Agent 共用的 ~/.agents/skills。${readers.length === 0 ? "还在读取这个目录的 Agent 也会一起失去它。" : `${joinNames(readers)} 读取的是同一份文件，卸载后也会一起消失。`}`;
			}
			if (external) return `会从 ${agentName} 的 Skill 目录移入回收站。MCP 配置和其它 Agent 的同名 Skill 不会改动。`;
			const others = item.installedScopes.filter((id) => id !== "dsh").map((id) => agents.find((agent) => agent.id === id)?.name ?? id);
			const noun = item.kind === "skill" ? "Skill" : "配置";
			const tools = item.kind === "mcp" && item.toolCountKnown ? item.toolCount ?? item.tools.length : 0;
			const toolNote = tools > 0 ? `它在 DeepSeek Harness 里提供的 ${tools} 个工具会一起消失。` : "";
			if (others.length === 0) return `目前只安装在 DeepSeek Harness。这次只移除这一份${noun}。${toolNote}`;
			const kept = others.length === 1 ? `${others[0]} 的${noun}会保留` : `${joinNames(others)} 的${noun}都会保留`;
			return `同时还安装在 ${joinNames(others)}。这次只移除 DeepSeek Harness 的${noun}，${kept}。${toolNote}`;
		}
		/** Uninstall confirmation. */
		function UninstallDialog({ state, store }) {
			const modal = state.modal;
			const key = modal?.kind === "uninstall" ? modal.key : "";
			const requested = modal?.kind === "uninstall" ? modal.agent : void 0;
			const item = state.snapshot?.items.find((candidate) => candidate.key === key);
			const [busy, setBusy] = (0, react.useState)(false);
			const pending = item === void 0 ? false : state.pending.has(item.key);
			const target = item === void 0 ? "dsh" : uninstallTarget(item, requested);
			const agentName = state.snapshot?.agents.find((agent) => agent.id === target)?.name ?? target;
			const externalSkill = item?.kind === "skill" && target !== "dsh";
			const globalSkill = item?.kind === "skill" && capabilityReach(item) === "global";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-head",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h2", { children: ["卸载 ", item?.name ?? "能力"] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: globalSkill ? "此操作移除所有 Agent 共用的这一份技能文件。" : externalSkill ? `此操作只移除 ${agentName} 中的这一份技能文件。` : item?.kind === "skill" ? "此操作只移除 DeepSeek Harness 中的这一份技能文件。" : "此操作只移除 DeepSeek Harness 中的这一份配置。" })]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-body",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-impact",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "alert" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: item === void 0 ? "未找到这项能力，无法预览影响。" : uninstallImpact(item, state.snapshot?.agents ?? [], externalSkill, agentName) })]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ch-doc",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: item?.kind === "skill" ? "文件会移入回收站。可在 5 秒内点提示条「撤销」，之后仍可从回收站恢复。" : "配置会记入回收站。可在 5 秒内点提示条「撤销」，之后仍可从回收站恢复。" })
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-foot",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "ch-hint",
							children: globalSkill ? "移走的是共享目录里的文件，不是 DeepSeek Harness 的单独副本" : externalSkill ? "只移除这一份 Skill，不改 MCP 配置" : DSH_ONLY_HINT
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ch-btn",
							onClick: () => store.closeModal(),
							children: "取消"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ch-btn ch-danger",
							disabled: busy || pending || item === void 0,
							onClick: () => {
								setBusy(true);
								store.confirmRemove().finally(() => setBusy(false));
							},
							children: "确认卸载"
						})
					]
				})
			] });
		}
		/** Recycle bin: restore or permanently delete an uninstalled skill or MCP server. */
		function TrashDialog({ state, store }) {
			const items = [...state.snapshot?.trash ?? []].sort((left, right) => right.removedAt - left.removedAt);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-head",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: "回收站" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "卸载的 Skill 和 MCP 会留在这里，可以恢复到原来的位置。" })]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ch-modal-body",
					children: items.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-empty",
						style: { padding: 30 },
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ch-em-ico",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "trash" })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: "回收站是空的" }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "卸载 Skill 或 MCP 之后，可以从这里找回。" })
						]
					}) : items.map((item) => {
						const pending = state.pending.has(`trash:${item.id}`);
						const when = new Date(item.removedAt).toLocaleString("zh-CN", {
							month: "numeric",
							day: "numeric",
							hour: "2-digit",
							minute: "2-digit"
						});
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ch-tool-row",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: item.kind === "skill" ? "Skill" : "MCP" }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									style: { flex: 1 },
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {
											style: {
												color: "var(--ch-ink)",
												fontWeight: 600
											},
											children: item.name
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("br", {}),
										item.origin,
										" · ",
										when
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ch-trash-actions",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ch-btn ch-sm",
										disabled: pending,
										onClick: () => {
											store.restoreTrash(item.id);
										},
										children: "恢复"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ch-btn ch-sm ch-danger",
										disabled: pending,
										onClick: () => {
											store.discardTrash(item.id);
										},
										children: "删除"
									})]
								})
							]
						}, item.id);
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-foot",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "ch-hint",
						children: "恢复到卸载前的位置；原位置已有同名文件时会拒绝恢复"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ch-btn ch-primary",
						onClick: () => store.closeModal(),
						children: "关闭"
					})]
				})
			] });
		}
		/** Activity log. */
		function ActivityDialog({ state, store }) {
			const entries = [...state.snapshot?.activity ?? []].reverse();
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-head",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: "操作记录" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "本会话内的变更，可用于回溯与快速撤销。" })]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ch-modal-body",
					children: entries.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-empty",
						style: { padding: 30 },
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ch-em-ico",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "clock" })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: "还没有操作" }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: "安装、启停、卸载都会记录在这里。" })
						]
					}) : entries.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-tool-row",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: new Date(entry.at).toLocaleTimeString("zh-CN", {
								hour: "2-digit",
								minute: "2-digit"
							}) }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: entry.text }),
							entry.undoable ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ch-badge ch-info",
								children: "可撤销"
							}) : null
						]
					}, entry.id))
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-modal-foot",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "ch-hint" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ch-btn ch-primary",
						onClick: () => store.closeModal(),
						children: "关闭"
					})]
				})
			] });
		}
		/** Which body one modal renders. */
		function ModalBody({ modal, state, store }) {
			if (modal.kind === "install") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(InstallDialog, {
				state,
				store
			});
			if (modal.kind === "uninstall") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UninstallDialog, {
				state,
				store
			});
			if (modal.kind === "activity") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActivityDialog, {
				state,
				store
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TrashDialog, {
				state,
				store
			});
		}
		/**
		* Portal host for the dialogs. The last closed modal stays for its exit
		* transition.
		* @param props - live state and actions.
		* @returns the overlay DOM.
		*/
		function DialogHost({ state, store }) {
			const modal = state.modal;
			const mounted = usePresence(modal !== null, 190);
			const last = (0, react.useRef)(null);
			if (modal !== null) last.current = modal;
			const shown = modal ?? last.current;
			const ref = (0, react.useRef)(null);
			useFocusTrap(modal !== null, ref);
			if (!mounted || shown === null) return null;
			const label = shown.kind === "install" ? "安装能力" : shown.kind === "uninstall" ? "卸载能力" : shown.kind === "activity" ? "操作记录" : "回收站";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: modal !== null ? "ch-modal-wrap show" : "ch-modal-wrap",
				"aria-hidden": modal === null,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					ref,
					className: shown.kind === "uninstall" ? "ch-modal ch-small" : "ch-modal",
					role: "dialog",
					"aria-modal": modal !== null,
					"aria-label": label,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModalBody, {
						modal: shown,
						state,
						store
					})
				})
			});
		}
		/** Shared overlay scrim. */
		function Scrim({ state, store }) {
			const active = state.drawerOpen || state.modal !== null;
			if (!usePresence(active, 200)) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: active ? "ch-scrim show" : "ch-scrim",
				onClick: () => store.escape(),
				"aria-hidden": "true"
			});
		}
		/** Toast stack, including the 5-second undo action. */
		function Toasts({ state, store }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "ch-toasts",
				"aria-live": "polite",
				children: state.toasts.map((toast) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: toast.tone === "error" ? "ch-toast ch-error" : "ch-toast",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: toast.tone === "error" ? "alert" : "check" }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: toast.text }),
						toast.undoToken !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								store.undo(toast.id);
							},
							children: "撤销"
						}) : null
					]
				}, toast.id))
			});
		}
		//#endregion
		//#region src/shell/components/Portal.tsx
		/**
		* Overlay portal. Drawer, dialogs and toasts live on `document.body` so a host
		* pane's overflow or transform cannot clip them; the wrapper still carries
		* `.dsh-skill-mcp-hub` so the scoped variables and prefix rules apply.
		*/
		/**
		* Render children into a body-level scoped wrapper.
		* @param props - bucket and content.
		* @returns the portal.
		*/
		function Portal({ size, children }) {
			const [target] = (0, react.useState)(() => {
				if (typeof document === "undefined") return null;
				const element = document.createElement("div");
				element.className = "dsh-skill-mcp-hub ch-layer";
				element.dataset.chSize = "wide";
				return element;
			});
			(0, react.useEffect)(() => {
				if (target === null) return;
				document.body.appendChild(target);
				return () => {
					target.remove();
				};
			}, [target]);
			(0, react.useEffect)(() => {
				if (target !== null) target.dataset.chSize = size;
			}, [target, size]);
			if (target === null) return null;
			return (0, react_dom.createPortal)(children, target);
		}
		//#endregion
		//#region src/shell/components/Sidebar.tsx
		/**
		* The 236px in-page sidebar: brand, three views, agent sub-navigation, tools
		* and the connection footer. Every count is recomputed from the live snapshot.
		*/
		/** Package version shown by the chip; kept in step with package.json. */
		const VERSION = "capability-hub v0.1.2";
		/**
		* One sidebar.
		* @param props - live state and actions.
		* @returns the panel.
		*/
		function Sidebar({ state, store }) {
			const snapshot = state.snapshot;
			const items = snapshot?.items ?? [];
			const agents = snapshot?.agents ?? [];
			const dshCount = items.filter(inDsh).length;
			const externalCount = items.filter(installedExternally).length;
			const bridgeCount = snapshot?.bridgeMissingCount ?? 0;
			const trashCount = snapshot?.trash.length ?? 0;
			const installed = agents.filter((agent) => agent.id !== "dsh" && agent.available);
			const installedIds = installed.map((agent) => agent.id).join("\0");
			const liveLabel = state.connection === "live" ? "本地管理 API 已连接" : state.connection === "connecting" ? "正在连接本地管理 API" : "本地管理 API 已断开";
			const openAgent = (id) => {
				if (state.filter.scope !== "other") store.setScope("other");
				store.setAgent(id);
			};
			(0, react.useEffect)(() => {
				if (snapshot === null || state.filter.scope !== "other" || state.filter.agent === "all") return;
				if (installedIds.split("\0").includes(state.filter.agent)) return;
				store.setAgent("all");
			}, [
				installedIds,
				snapshot,
				state.filter.agent,
				state.filter.scope,
				store
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("aside", {
				className: "ch-sidebar",
				"aria-label": "能力视图",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-brand",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "ch-mark",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
								name: "hub",
								size: 18
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: "Capability Hub" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: "MCP · Skill 统一管理" })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ch-nav-label",
						children: "能力视图"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("nav", {
						className: "ch-nav",
						"aria-label": "能力视图",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: state.filter.scope === "dsh" ? "ch-nav-item active" : "ch-nav-item",
								onClick: () => store.setScope("dsh"),
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "terminal" }),
									"DSH 能力",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ch-count",
										children: dshCount
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ch-caret-slot",
										"aria-hidden": "true"
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: state.filter.scope === "other" ? "ch-nav-item active open" : "ch-nav-item",
								"aria-expanded": state.filter.scope === "other",
								onClick: () => store.setScope("other"),
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "grid" }),
									"其它 Agent",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ch-count",
										title: "本机其它 Agent 上的能力条数，同名只计一次",
										children: externalCount
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
										name: "down",
										className: "ch-caret"
									})
								]
							}),
							state.filter.scope === "other" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-subnav",
								"aria-label": "Agent 过滤",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: state.filter.agent === "all" ? "active" : "",
										onClick: () => openAgent("all"),
										children: "全部"
									}),
									installed.map((agent) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: state.filter.agent === agent.id ? "active" : "",
										title: agent.root,
										onClick: () => openAgent(agent.id),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
											className: "ch-dot",
											style: { "--ch-agent": agent.color }
										}), agent.name]
									}, agent.id)),
									installed.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "ch-subnav-empty",
										children: "本机未检测到已安装的 Agent"
									}) : null
								]
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: state.filter.scope === "bridge" ? "ch-nav-item active" : "ch-nav-item",
								onClick: () => store.setScope("bridge"),
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "bridge" }),
									"待引入",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ch-count",
										children: bridgeCount
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ch-caret-slot",
										"aria-hidden": "true"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ch-nav-label",
						children: "工具"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "ch-nav-item",
						onClick: () => store.openTrash(),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "trash" }),
							"回收站",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ch-count",
								children: trashCount
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "ch-nav-item",
						onClick: () => store.openActivity(),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "clock" }), "操作记录"]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-side-foot",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-plugin-chip",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "bolt" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: VERSION }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("br", {}),
									"web profile · 仅本机可见"
								] })]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: state.connection === "live" ? "ch-live" : "ch-live off",
								title: state.error ?? void 0,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}), liveLabel]
							}),
							state.snapshot?.profilePatchPath !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-plugin-chip ch-path-chip",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "clip" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "ch-path-chip-text",
										children: state.snapshot.profilePatchPath
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "ch-path-tip",
										role: "tooltip",
										children: state.snapshot.profilePatchPath
									})
								]
							}) : null
						]
					})
				]
			});
		}
		//#endregion
		//#region src/shell/components/Toolbar.tsx
		/** Count line. A skill list names each origin group that is actually present. */
		function resultLabel(filter, visible) {
			if (filter.type === "skill") {
				const parts = partitionSkillOrigin(visible, filter);
				const bits = [
					parts.builtin.length > 0 ? `内置 ${parts.builtin.length}` : "",
					parts.agent.length > 0 ? `本 Agent ${parts.agent.length}` : "",
					parts.global.length > 0 ? `全局 ${parts.global.length}` : ""
				].filter((bit) => bit.length > 0);
				if (bits.length > 1) return bits.join(" · ");
			}
			if (filter.scope !== "dsh") return `${visible.length} 项`;
			const parts = partitionReach(visible);
			if (parts.global.length === 0) return `${visible.length} 项`;
			return `本 Agent ${parts.agent.length} · 全局 ${parts.global.length}`;
		}
		/**
		* The toolbar above the list.
		* @param props - current filter, visible result and actions.
		* @returns the toolbar.
		*/
		function Toolbar({ state, store, visible }) {
			const filter = state.filter;
			const options = statusOptions(filter.type);
			const statusChoices = filter.scope === "dsh" ? options : [...options, ...options.some((option) => option.value === "configured") ? [] : [{
				value: "configured",
				label: "已配置"
			}]];
			const missing = visible.filter((item) => !inDsh(item));
			const changeStatus = (event) => {
				store.setStatus(event.target.value);
			};
			const changeSort = (event) => {
				store.setSort(event.target.value);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ch-toolbar",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-seg",
						role: "group",
						"aria-label": "能力类型",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: filter.type === "skill" ? "active" : "",
							onClick: () => store.setType("skill"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "spark" }), "Skill"]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: filter.type === "mcp" ? "active" : "",
							onClick: () => store.setType("mcp"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "terminal" }), "MCP"]
						})]
					}),
					filter.scope === "bridge" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ch-seg",
						role: "group",
						"aria-label": "差异过滤",
						children: [
							["missing", "其它 Agent 有"],
							["both", "两边都有"],
							["dshonly", "仅 DSH 有"]
						].map(([value, label]) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: filter.bridge === value ? "active" : "",
							onClick: () => store.setBridge(value),
							children: label
						}, value))
					}), filter.bridge === "missing" && missing.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "ch-btn ch-sm ch-primary",
						disabled: missing.some((item) => state.pending.has(item.key)),
						onClick: () => {
							store.installAll(missing.map((item) => item.key));
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "bridge" }), missing.some((item) => state.pending.has(item.key)) ? "引入中…" : "一键引入全部"]
					}) : null] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
						className: "ch-select",
						value: filter.status,
						onChange: changeStatus,
						"aria-label": "状态筛选",
						children: statusChoices.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: option.value,
							children: option.label
						}, option.value))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
						className: "ch-select",
						value: filter.sort,
						onChange: changeSort,
						"aria-label": "排序",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
								value: "default",
								children: "默认排序"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
								value: "name",
								children: "按名称"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
								value: "status",
								children: "按状态"
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ch-result-count",
						children: resultLabel(filter, visible)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ch-viewtoggle",
						role: "group",
						"aria-label": "视图",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: state.listView === "list" ? "active" : "",
							"aria-label": "列表视图",
							"aria-pressed": state.listView === "list",
							onClick: () => store.setListView("list"),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "list" })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: state.listView === "grid" ? "active" : "",
							"aria-label": "卡片视图",
							"aria-pressed": state.listView === "grid",
							onClick: () => store.setListView("grid"),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "card" })
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/shell/App.tsx
		/**
		* The centre page. It owns the store's lifetime, measures the container for the
		* three prototype breakpoints, and composes the sidebar, header, stats, cards
		* and the portalled overlays.
		*/
		/** Floor for the detail drawer. Wider panes raise this so the panel meets the main column. */
		const DRAWER_MIN_PX = 468;
		/** Space left between the main column's right edge and the drawer. */
		const DRAWER_GAP_PX = 24;
		/**
		* Drawer width that absorbs the empty band to the right of the main column.
		* Below the floor the drawer stays put and overlays the column, as on a normal window.
		* @param contentRight - main column's right edge, in viewport pixels.
		* @param viewportWidth - layout viewport width.
		* @returns the drawer width in pixels.
		*/
		function fittedDrawerWidth(contentRight, viewportWidth) {
			if (contentRight <= 0 || viewportWidth <= 0) return DRAWER_MIN_PX;
			return Math.max(DRAWER_MIN_PX, Math.round(viewportWidth - contentRight - DRAWER_GAP_PX));
		}
		/** mac key hint for the search box. */
		function keyHint() {
			if (typeof navigator === "undefined") return "⌘ K";
			return /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";
		}
		/** Download the visible items with secrets already masked by the Host. */
		function exportVisible(items, view, agent) {
			const data = {
				generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				view,
				agent,
				secretFieldsMasked: true,
				items: items.map((item) => ({
					...item,
					agent: item.owner,
					secretFieldsMasked: true
				}))
			};
			const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = "capability-hub-export.json";
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
		}
		/** Header copy per view. */
		function pageCopy(state) {
			if (state.filter.scope === "dsh") return {
				eyebrow: "当前 profile",
				title: "DSH 能力",
				description: "先看会写入模型目录的技能，再按内置、这个 Agent 自己的技能、全局技能分组。进不了目录的会标出原因。",
				crumb: "DSH 能力"
			};
			if (state.filter.scope === "other") {
				const selected = state.snapshot?.agents.find((agent) => agent.id === state.filter.agent);
				return {
					eyebrow: "本机配置",
					title: selected?.name ?? "其它 Agent",
					description: "查看各 Agent 的本机 MCP 配置与 Skill 目录。用户安装的 Skill 可以卸载，DSH Bundled 和各 Agent 自带的内置技能除外。MCP 仍只读，也可把缺失的能力引入 DSH。",
					crumb: `其它 Agent / ${selected?.name ?? "全部"}`
				};
			}
			return {
				eyebrow: "差异视图",
				title: "待引入",
				description: "本机其它 Agent 已有、DSH 还没有的能力。确认后只搬运配置结构，凭据用占位符。",
				crumb: "待引入"
			};
		}
		/**
		* Mount the page against one API.
		* @param props - the Host Remote face.
		* @returns the page.
		*/
		function CapabilityHubPage({ api }) {
			const [store] = (0, react.useState)(() => new HubStore(api));
			const state = (0, react.useSyncExternalStore)(store.subscribe, store.getState, store.getState);
			const root = (0, react.useRef)(null);
			const [size, setSize] = (0, react.useState)("wide");
			const [drawerWidth, setDrawerWidth] = (0, react.useState)(DRAWER_MIN_PX);
			const [hint] = (0, react.useState)(keyHint);
			(0, react.useEffect)(() => {
				ensureStyles();
				store.start();
				return () => store.dispose();
			}, [store]);
			(0, react.useEffect)(() => {
				const node = root.current;
				if (node === null) return;
				const measure = () => {
					const width = node.getBoundingClientRect().width;
					const next = width <= 520 ? "small" : width <= 860 ? "narrow" : width <= 1180 ? "medium" : "wide";
					setSize(next);
					if (next === "narrow" || next === "small") {
						setDrawerWidth(DRAWER_MIN_PX);
						return;
					}
					const main = node.querySelector(".ch-main");
					const contentRight = main instanceof HTMLElement ? main.getBoundingClientRect().right : 0;
					setDrawerWidth(fittedDrawerWidth(contentRight, window.innerWidth));
				};
				measure();
				window.addEventListener("resize", measure);
				if (typeof ResizeObserver === "undefined") return () => window.removeEventListener("resize", measure);
				const observer = new ResizeObserver(measure);
				observer.observe(node);
				return () => {
					observer.disconnect();
					window.removeEventListener("resize", measure);
				};
			}, []);
			(0, react.useEffect)(() => {
				const onKeyDown = (event) => {
					if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
						event.preventDefault();
						store.focusSearch();
						return;
					}
					if (event.key === "Escape") store.escape();
				};
				document.addEventListener("keydown", onKeyDown);
				return () => document.removeEventListener("keydown", onKeyDown);
			}, [store]);
			const snapshot = state.snapshot;
			const visible = selectVisible(state);
			const stats = selectStats(state);
			const copy = pageCopy(state);
			const missing = snapshot?.bridgeMissingCount ?? 0;
			const warnings = snapshot?.warnings ?? [];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-skill-mcp-hub",
				ref: root,
				"data-ch-size": size,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ch-app",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Sidebar, {
						state,
						store
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("main", {
						className: "ch-main",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-topbar",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ch-crumb",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "设置" }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
											name: "down",
											size: 12
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: copy.crumb })
									]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ch-top-actions",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "ch-searchbox",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "search" }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
												"data-ch-search": true,
												value: state.queryDraft,
												placeholder: "搜索能力、工具、来源…",
												"aria-label": "搜索",
												onChange: (event) => store.setQuery(event.target.value)
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("kbd", { children: hint })
										]
									})
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-page-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "ch-eyebrow",
										children: copy.eyebrow
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", { children: copy.title }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "ch-lede",
										children: copy.description
									})
								] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ch-head-actions",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "ch-btn",
										disabled: snapshot === null,
										onClick: () => {
											if (snapshot === null) return;
											exportVisible(visible, state.filter.scope, state.filter.agent);
											store.toast(`已导出 ${visible.length} 项配置（凭据已掩码）`);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "export" }), "导出 JSON"]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "ch-btn ch-primary",
										onClick: () => store.openInstall(),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "plus" }), "安装能力"]
									})]
								})]
							}),
							state.connection === "offline" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-errorbar",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "alert" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
										"本地管理 API 已断开",
										state.error !== null ? `：${state.error}` : "",
										"。仍在显示最后一次快照。"
									] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ch-btn ch-sm",
										onClick: () => store.reconnect(),
										children: "重新连接"
									})
								]
							}) : null,
							warnings.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-errorbar",
								style: {
									background: "var(--ch-amber-soft)",
									borderColor: "#ecd9b2",
									color: "#765015"
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "alert" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [warnings.slice(0, 3).join(" · "), warnings.length > 3 ? ` · 还有 ${warnings.length - 3} 条` : ""] })]
							}) : null,
							snapshot === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ch-loading",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: "ch-spinner" }), "正在读取 DSH 能力…"]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								state.filter.scope === "dsh" && missing > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ch-notice",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "spark" }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
											"本机其它 Agent 有 ",
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [missing, " 项"] }),
											"能力尚未装到 DSH。"
										] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "ch-btn ch-sm",
											onClick: () => store.setScope("bridge"),
											children: ["查看待引入", /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, { name: "down" })]
										})
									]
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ch-stats",
									children: stats.map((card) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ch-stat",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "ch-label",
												children: card.label
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "ch-num",
												children: card.value
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: card.tone.length > 0 ? `ch-sub ch-${card.tone}` : "ch-sub",
												children: card.sub
											})
										]
									}, card.label))
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Toolbar, {
									state,
									store,
									visible
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CapabilityList, {
									state,
									store,
									visible,
									agents: snapshot.agents
								})
							] })
						]
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Portal, {
					size,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Scrim, {
							state,
							store
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Drawer, {
							state,
							store,
							width: drawerWidth
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DialogHost, {
							state,
							store
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Toasts, {
							state,
							store
						})
					]
				})]
			});
		}
		//#endregion
		//#region src/shell/api.ts
		/** A failed Remote call, preserving the Host error code. */
		var HubApiError = class extends Error {
			code;
			constructor(code, message) {
				super(message);
				this.name = "HubApiError";
				this.code = code;
			}
		};
		/**
		* Turn one Remote result into its value or a thrown `HubApiError`.
		* @param result - carrier result.
		* @returns the business value.
		*/
		function unwrap(result) {
			if (result.ok) return result.value;
			const failure = result.error;
			throw new HubApiError(typeof failure.code === "string" ? failure.code : "capability-hub/failed", typeof failure.message === "string" && failure.message.length > 0 ? failure.message : "本地管理 API 调用失败");
		}
		/**
		* Bind the mounted namespace to the page's API surface.
		* @param face - `ctx.remote.capabilityHub`.
		* @returns promise-based operations.
		*/
		function createApi(face) {
			return {
				async snapshot() {
					return unwrap(await face.snapshot());
				},
				watch() {
					return face.watch();
				},
				async parseMcpConfig(text) {
					return unwrap(await face.parseMcpConfig(text));
				},
				async installParsed(token, indices) {
					return unwrap(await face.installParsed(token, indices));
				},
				async installMcp(input) {
					return unwrap(await face.installMcp(input));
				},
				async updateMcp(name, input) {
					return unwrap(await face.updateMcp(name, input));
				},
				async removeMcp(name) {
					return unwrap(await face.removeMcp(name));
				},
				async setMcpEnabled(name, enabled) {
					return unwrap(await face.setMcpEnabled(name, enabled));
				},
				async restartMcp(name) {
					return unwrap(await face.restartMcp(name));
				},
				async probeMcp(name) {
					return unwrap(await face.probeMcp(name));
				},
				async getMcpDraft(name) {
					return unwrap(await face.getMcpDraft(name));
				},
				async installSkill(input) {
					return unwrap(await face.installSkill(input));
				},
				async installSkillArchive(input) {
					return unwrap(await face.installSkillArchive(input));
				},
				async removeSkill(name, agent = "dsh") {
					return unwrap(await face.removeSkill(name, agent));
				},
				async setSkillEnabled(name, enabled) {
					return unwrap(await face.setSkillEnabled(name, enabled));
				},
				async restartSkill(name) {
					return unwrap(await face.restartSkill(name));
				},
				async getSkillContent(name, agent = "dsh") {
					return unwrap(await face.getSkillContent(name, agent));
				},
				async listCatalog() {
					return unwrap(await face.listCatalog());
				},
				async installCatalog(names) {
					return unwrap(await face.installCatalog(names));
				},
				async importCapabilities(keys, target) {
					return unwrap(await face.importCapabilities(keys, target));
				},
				async restoreTrash(id) {
					return unwrap(await face.restoreTrash(id));
				},
				async discardTrash(id) {
					return unwrap(await face.discardTrash(id));
				},
				async undo(token) {
					return unwrap(await face.undo(token));
				},
				async refresh() {
					return unwrap(await face.refresh());
				}
			};
		}
		//#endregion
		//#region src/shell/remote.ts
		/** Strict boundary codec. The gateway checks the mode; parsing stays local. */
		function codec(typeSymbol, parse) {
			return {
				mode: "strict",
				typeSymbol,
				create: () => ({ parse }),
				jsonSchema: { description: typeSymbol }
			};
		}
		const stringCodec = codec("string", (value) => {
			if (typeof value !== "string") throw new Error("dsh-skill-mcp-hub: remote argument must be a string");
			return value;
		});
		const booleanCodec = codec("boolean", (value) => {
			if (typeof value !== "boolean") throw new Error("dsh-skill-mcp-hub: remote argument must be a boolean");
			return value;
		});
		const numberListCodec = codec("number[]", (value) => {
			if (!Array.isArray(value) || value.some((entry) => typeof entry !== "number")) throw new Error("dsh-skill-mcp-hub: remote argument must be a number array");
			return value;
		});
		const stringListCodec = codec("string[]", (value) => {
			if (!Array.isArray(value) || value.some((entry) => typeof entry !== "string")) throw new Error("dsh-skill-mcp-hub: remote argument must be a string array");
			return value;
		});
		const jsonCodec = codec("json", (value) => value);
		const snapshotCodec = codec("dsh-skill-mcp-hub#HubSnapshot", (value) => value);
		const parsedPreviewCodec = codec("dsh-skill-mcp-hub#ParsedMcpPreview", (value) => value);
		const installResultCodec = codec("dsh-skill-mcp-hub#InstallResult", (value) => value);
		const mutationResultCodec = codec("dsh-skill-mcp-hub#MutationResult", (value) => value);
		const probeViewCodec = codec("dsh-skill-mcp-hub#ProbeView", (value) => value);
		const mcpDraftCodec = codec("dsh-skill-mcp-hub#McpEditDraft", (value) => value);
		const skillContentCodec = codec("dsh-skill-mcp-hub#SkillContentView", (value) => value);
		const catalogCodec = codec("dsh-skill-mcp-hub#CatalogItem[]", (value) => value);
		const bulkResultCodec = codec("dsh-skill-mcp-hub#BulkImportResult", (value) => value);
		const undoResultCodec = codec("dsh-skill-mcp-hub#UndoResult", (value) => value);
		const voidCodec = codec("void", (value) => value);
		function endpoint(method, parameters, result, mode) {
			return {
				id: `dsh-skill-mcp-hub#capabilityHub/${method}`,
				service: "capabilityHub",
				namespace: "capabilityHub",
				method,
				...mode === void 0 ? {} : { mode },
				invocation: { kind: "direct" },
				parameters: parameters.map((parameter) => ({
					...parameter,
					wire: parameter.wire ?? parameter.name
				})),
				cancellation: { parameter: "signal" },
				result
			};
		}
		/** Mount this before reading `ctx.remote.capabilityHub`. Nothing else publishes the namespace. */
		const capabilityHubRemote = {
			package: "dsh-skill-mcp-hub",
			descriptors: [
				endpoint("snapshot", [], snapshotCodec),
				endpoint("watch", [], snapshotCodec, "stream"),
				endpoint("parseMcpConfig", [{
					name: "text",
					source: "json",
					codec: stringCodec
				}], parsedPreviewCodec),
				endpoint("installParsed", [{
					name: "token",
					source: "json",
					codec: stringCodec
				}, {
					name: "indices",
					source: "json",
					codec: numberListCodec
				}], installResultCodec),
				endpoint("installMcp", [{
					name: "input",
					source: "json",
					codec: jsonCodec
				}], installResultCodec),
				endpoint("updateMcp", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}, {
					name: "input",
					source: "json",
					codec: jsonCodec
				}], mutationResultCodec),
				endpoint("removeMcp", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}], mutationResultCodec),
				endpoint("setMcpEnabled", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}, {
					name: "enabled",
					source: "json",
					codec: booleanCodec
				}], mutationResultCodec),
				endpoint("restartMcp", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}], mutationResultCodec),
				endpoint("probeMcp", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}], probeViewCodec),
				endpoint("getMcpDraft", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}], mcpDraftCodec),
				endpoint("installSkill", [{
					name: "input",
					source: "json",
					codec: jsonCodec
				}], installResultCodec),
				endpoint("installSkillArchive", [{
					name: "input",
					source: "json",
					codec: jsonCodec
				}], installResultCodec),
				endpoint("removeSkill", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}, {
					name: "agentScope",
					source: "json",
					codec: stringCodec
				}], mutationResultCodec),
				endpoint("setSkillEnabled", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}, {
					name: "enabled",
					source: "json",
					codec: booleanCodec
				}], mutationResultCodec),
				endpoint("restartSkill", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}], mutationResultCodec),
				endpoint("getSkillContent", [{
					name: "name",
					source: "json",
					codec: stringCodec
				}, {
					name: "agent",
					source: "json",
					codec: stringCodec
				}], skillContentCodec),
				endpoint("listCatalog", [], catalogCodec),
				endpoint("installCatalog", [{
					name: "names",
					source: "json",
					codec: stringListCodec
				}], bulkResultCodec),
				endpoint("importCapabilities", [{
					name: "keys",
					source: "json",
					codec: stringListCodec
				}, {
					name: "target",
					source: "json",
					codec: stringCodec
				}], bulkResultCodec),
				endpoint("restoreTrash", [{
					name: "id",
					source: "json",
					codec: stringCodec
				}], mutationResultCodec),
				endpoint("discardTrash", [{
					name: "id",
					source: "json",
					codec: stringCodec
				}], mutationResultCodec),
				endpoint("undo", [{
					name: "token",
					source: "json",
					codec: stringCodec
				}], undoResultCodec),
				endpoint("refresh", [], voidCodec)
			]
		};
		//#endregion
		//#region src/shell/index.ts
		/** Page key shared by the sidebar row and the centre slot. */
		const PANEL_ID = "dsh-skill-mcp-hub";
		/** Services required before apply. `remote:capabilityHub` (or legacy `remote.capabilityHub`) is mounted by apply. */
		const inject = ["slots", "remote"];
		/**
		* Register the entry points.
		* @param ctx - browser plugin context.
		*/
		async function apply(ctx) {
			ensureStyles();
			await ctx.remote.$mount(capabilityHubRemote);
			const remoteKey = ctx.get("remote:capabilityHub") !== void 0 ? "remote:capabilityHub" : "remote.capabilityHub";
			ctx.inject([remoteKey], (hubCtx) => {
				const api = createApi(hubCtx.remote.capabilityHub);
				hubCtx.slots.inject("sidebar.panellist", () => hubCtx.slots.register({
					name: "sidebar.panellist",
					id: PANEL_ID,
					order: 40,
					label: () => "能力中心「Skill / MCP」"
				}, CapabilityHubIcon));
				hubCtx.slots.inject("main", () => hubCtx.slots.register({
					name: "main",
					key: PANEL_ID
				}, () => (0, react.createElement)(CapabilityHubPage, { api })));
			});
		}
		//#endregion
		exports.PANEL_ID = PANEL_ID;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=index.js.map