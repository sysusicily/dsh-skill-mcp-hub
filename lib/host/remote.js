var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { hubError } from '../shared/errors.js';
import { isAgentId, parseIndices, parseKeys, parseTarget, readOptionalString, readString } from '../shared/parse.js';
/** Namespace service mounted as `ctx.capabilityHub`. */
let CapabilityHubRemote = (() => {
    let _classSuper = TypertRemoteService;
    let _instanceExtraInitializers = [];
    let _snapshot_decorators;
    let _watch_decorators;
    let _parseMcpConfig_decorators;
    let _installParsed_decorators;
    let _installMcp_decorators;
    let _updateMcp_decorators;
    let _removeMcp_decorators;
    let _setMcpEnabled_decorators;
    let _restartMcp_decorators;
    let _probeMcp_decorators;
    let _getMcpDraft_decorators;
    let _installSkill_decorators;
    let _installSkillArchive_decorators;
    let _removeSkill_decorators;
    let _setSkillEnabled_decorators;
    let _restartSkill_decorators;
    let _getSkillContent_decorators;
    let _listCatalog_decorators;
    let _installCatalog_decorators;
    let _importCapabilities_decorators;
    let _restoreTrash_decorators;
    let _discardTrash_decorators;
    let _undo_decorators;
    let _refresh_decorators;
    return class CapabilityHubRemote extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _snapshot_decorators = [Remote];
            _watch_decorators = [Remote({ mode: 'stream' })];
            _parseMcpConfig_decorators = [Remote];
            _installParsed_decorators = [Remote];
            _installMcp_decorators = [Remote];
            _updateMcp_decorators = [Remote];
            _removeMcp_decorators = [Remote];
            _setMcpEnabled_decorators = [Remote];
            _restartMcp_decorators = [Remote];
            _probeMcp_decorators = [Remote];
            _getMcpDraft_decorators = [Remote];
            _installSkill_decorators = [Remote];
            _installSkillArchive_decorators = [Remote];
            _removeSkill_decorators = [Remote];
            _setSkillEnabled_decorators = [Remote];
            _restartSkill_decorators = [Remote];
            _getSkillContent_decorators = [Remote];
            _listCatalog_decorators = [Remote];
            _installCatalog_decorators = [Remote];
            _importCapabilities_decorators = [Remote];
            _restoreTrash_decorators = [Remote];
            _discardTrash_decorators = [Remote];
            _undo_decorators = [Remote];
            _refresh_decorators = [Remote];
            __esDecorate(this, null, _snapshot_decorators, { kind: "method", name: "snapshot", static: false, private: false, access: { has: obj => "snapshot" in obj, get: obj => obj.snapshot }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _watch_decorators, { kind: "method", name: "watch", static: false, private: false, access: { has: obj => "watch" in obj, get: obj => obj.watch }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _parseMcpConfig_decorators, { kind: "method", name: "parseMcpConfig", static: false, private: false, access: { has: obj => "parseMcpConfig" in obj, get: obj => obj.parseMcpConfig }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _installParsed_decorators, { kind: "method", name: "installParsed", static: false, private: false, access: { has: obj => "installParsed" in obj, get: obj => obj.installParsed }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _installMcp_decorators, { kind: "method", name: "installMcp", static: false, private: false, access: { has: obj => "installMcp" in obj, get: obj => obj.installMcp }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _updateMcp_decorators, { kind: "method", name: "updateMcp", static: false, private: false, access: { has: obj => "updateMcp" in obj, get: obj => obj.updateMcp }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _removeMcp_decorators, { kind: "method", name: "removeMcp", static: false, private: false, access: { has: obj => "removeMcp" in obj, get: obj => obj.removeMcp }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _setMcpEnabled_decorators, { kind: "method", name: "setMcpEnabled", static: false, private: false, access: { has: obj => "setMcpEnabled" in obj, get: obj => obj.setMcpEnabled }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _restartMcp_decorators, { kind: "method", name: "restartMcp", static: false, private: false, access: { has: obj => "restartMcp" in obj, get: obj => obj.restartMcp }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _probeMcp_decorators, { kind: "method", name: "probeMcp", static: false, private: false, access: { has: obj => "probeMcp" in obj, get: obj => obj.probeMcp }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _getMcpDraft_decorators, { kind: "method", name: "getMcpDraft", static: false, private: false, access: { has: obj => "getMcpDraft" in obj, get: obj => obj.getMcpDraft }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _installSkill_decorators, { kind: "method", name: "installSkill", static: false, private: false, access: { has: obj => "installSkill" in obj, get: obj => obj.installSkill }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _installSkillArchive_decorators, { kind: "method", name: "installSkillArchive", static: false, private: false, access: { has: obj => "installSkillArchive" in obj, get: obj => obj.installSkillArchive }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _removeSkill_decorators, { kind: "method", name: "removeSkill", static: false, private: false, access: { has: obj => "removeSkill" in obj, get: obj => obj.removeSkill }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _setSkillEnabled_decorators, { kind: "method", name: "setSkillEnabled", static: false, private: false, access: { has: obj => "setSkillEnabled" in obj, get: obj => obj.setSkillEnabled }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _restartSkill_decorators, { kind: "method", name: "restartSkill", static: false, private: false, access: { has: obj => "restartSkill" in obj, get: obj => obj.restartSkill }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _getSkillContent_decorators, { kind: "method", name: "getSkillContent", static: false, private: false, access: { has: obj => "getSkillContent" in obj, get: obj => obj.getSkillContent }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _listCatalog_decorators, { kind: "method", name: "listCatalog", static: false, private: false, access: { has: obj => "listCatalog" in obj, get: obj => obj.listCatalog }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _installCatalog_decorators, { kind: "method", name: "installCatalog", static: false, private: false, access: { has: obj => "installCatalog" in obj, get: obj => obj.installCatalog }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _importCapabilities_decorators, { kind: "method", name: "importCapabilities", static: false, private: false, access: { has: obj => "importCapabilities" in obj, get: obj => obj.importCapabilities }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _restoreTrash_decorators, { kind: "method", name: "restoreTrash", static: false, private: false, access: { has: obj => "restoreTrash" in obj, get: obj => obj.restoreTrash }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _discardTrash_decorators, { kind: "method", name: "discardTrash", static: false, private: false, access: { has: obj => "discardTrash" in obj, get: obj => obj.discardTrash }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _undo_decorators, { kind: "method", name: "undo", static: false, private: false, access: { has: obj => "undo" in obj, get: obj => obj.undo }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _refresh_decorators, { kind: "method", name: "refresh", static: false, private: false, access: { has: obj => "refresh" in obj, get: obj => obj.refresh }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        deps = __runInitializers(this, _instanceExtraInitializers);
        watchers = new Set();
        lifetime = new AbortController();
        constructor(ctx, deps) {
            super(ctx, 'capabilityHub');
            this.deps = deps;
        }
        touch() {
            for (const notify of this.watchers)
                notify();
        }
        /** Read the current page state. */
        async snapshot() {
            return this.deps.builder.build();
        }
        /**
         * Stream snapshots while they change.
         * @param signal - caller cancellation.
         * @returns the initial snapshot and every later revision.
         */
        async *watch(signal) {
            const lifetime = AbortSignal.any([signal, this.lifetime.signal]);
            let dirty = true;
            let wake;
            const notify = () => {
                dirty = true;
                const resolve = wake;
                wake = undefined;
                resolve?.();
            };
            this.watchers.add(notify);
            const interval = setInterval(notify, 2000);
            interval.unref?.();
            const managerAbort = new AbortController();
            const managerLoop = (async () => {
                try {
                    for await (const views of this.deps.ctx.mcpManager.watch(managerAbort.signal)) {
                        void views;
                        notify();
                    }
                }
                catch {
                    // The manager's watch ends when its service disposes.
                }
            })();
            const onAbort = () => { notify(); };
            lifetime.addEventListener('abort', onAbort, { once: true });
            try {
                let last;
                while (!lifetime.aborted) {
                    if (!dirty)
                        await new Promise((resolve) => { wake = resolve; });
                    if (lifetime.aborted)
                        break;
                    dirty = false;
                    await new Promise((resolve) => {
                        const timer = setTimeout(resolve, 100);
                        timer.unref?.();
                    });
                    if (lifetime.aborted)
                        break;
                    dirty = false;
                    let snapshot;
                    try {
                        snapshot = await this.deps.builder.build();
                    }
                    catch {
                        continue;
                    }
                    if (snapshot.revision === last)
                        continue;
                    last = snapshot.revision;
                    yield snapshot;
                }
            }
            finally {
                this.watchers.delete(notify);
                lifetime.removeEventListener('abort', onAbort);
                clearInterval(interval);
                managerAbort.abort();
                await managerLoop.catch(() => { });
            }
        }
        /** Parse pasted configuration into a masked preview. */
        async parseMcpConfig(text) {
            return this.deps.installs.parseMcpConfig(text);
        }
        /** Install selected preview items. */
        async installParsed(token, indices) {
            try {
                return await this.deps.installs.installParsed(readString(token, 'token', 128), parseIndices(indices));
            }
            finally {
                this.touch();
            }
        }
        /** Install one MCP server from the install dialog. */
        async installMcp(input) {
            try {
                return await this.deps.mcp.install(input);
            }
            finally {
                this.touch();
            }
        }
        /** Update one inserted MCP row. */
        async updateMcp(name, input) {
            try {
                return await this.deps.mcp.update(readString(name, 'name', 64), input);
            }
            finally {
                this.touch();
            }
        }
        /** Remove one inserted MCP row. */
        async removeMcp(name) {
            try {
                return await this.deps.mcp.remove(readString(name, 'name', 64));
            }
            finally {
                this.touch();
            }
        }
        /** Enable or disable one MCP row. */
        async setMcpEnabled(name, enabled) {
            if (typeof enabled !== 'boolean')
                throw hubError('capability-hub/invalid-input', 'enabled 必须是布尔值', { field: 'enabled' });
            try {
                return await this.deps.mcp.setEnabled(readString(name, 'name', 64), enabled);
            }
            finally {
                this.touch();
            }
        }
        /** Restart one MCP server. */
        async restartMcp(name) {
            try {
                return await this.deps.mcp.restart(readString(name, 'name', 64));
            }
            finally {
                this.touch();
            }
        }
        /** Probe one MCP server. */
        async probeMcp(name) {
            return this.deps.mcp.probe(readString(name, 'name', 64));
        }
        /** Read the edit draft of one inserted row. */
        async getMcpDraft(name) {
            return this.deps.mcp.draft(readString(name, 'name', 64));
        }
        /** Install one skill from a directory, file or Git URL. */
        async installSkill(input) {
            try {
                return await this.deps.skills.install(input);
            }
            finally {
                this.touch();
            }
        }
        /** Install one skill from an uploaded zip / tar.gz archive. */
        async installSkillArchive(input) {
            try {
                return await this.deps.skills.installArchive(input);
            }
            finally {
                this.touch();
            }
        }
        /**
         * Remove one skill. `dsh` removes the DSH copy unless it is bundled; any
         * other agent id removes that agent's user-installed skill files. Built-in
         * skill directories are refused.
         *
         * The parameter is named `agentScope` on purpose. SRC mode treats a
         * parameter named `agent` as the Agent lookup and rewrites its wire field
         * to `agentId`, which the page cannot satisfy with a plain agent id.
         */
        async removeSkill(name, agentScope) {
            const skillName = readString(name, 'name', 64);
            const requested = readOptionalString(agentScope, 'agentScope', 32)?.trim() ?? '';
            const scope = requested.length === 0 ? 'dsh' : requested;
            if (!isAgentId(scope))
                throw hubError('capability-hub/invalid-input', '未知的 Agent', { field: 'agentScope' });
            try {
                return scope === 'dsh'
                    ? await this.deps.skills.remove(skillName)
                    : await this.deps.externalSkills.remove(scope, skillName);
            }
            finally {
                this.touch();
            }
        }
        /** Mask or unmask one skill. */
        async setSkillEnabled(name, enabled) {
            if (typeof enabled !== 'boolean')
                throw hubError('capability-hub/invalid-input', 'enabled 必须是布尔值', { field: 'enabled' });
            try {
                return await this.deps.skills.setEnabled(readString(name, 'name', 64), enabled);
            }
            finally {
                this.touch();
            }
        }
        /** Re-read one skill from disk. */
        async restartSkill(name) {
            try {
                return await this.deps.skills.restart(readString(name, 'name', 64));
            }
            finally {
                this.touch();
            }
        }
        /**
         * Read one skill's definition for the drawer.
         * `dsh` reads the copy under DSH. Any other agent reads the file still in
         * that agent's skill directory.
         */
        async getSkillContent(name, agent) {
            const skillName = readString(name, 'name', 64);
            const scope = readString(agent, 'agent', 32);
            if (scope === 'dsh')
                return this.deps.skills.content(skillName);
            if (!isAgentId(scope))
                throw hubError('capability-hub/invalid-input', '未知的 Agent', { field: 'agent' });
            return this.deps.externalSkills.content(scope, skillName);
        }
        /** List the local catalog. */
        async listCatalog() {
            return this.deps.installs.listCatalog();
        }
        /** Install catalog entries by name. */
        async installCatalog(names) {
            try {
                return await this.deps.installs.installCatalog(names);
            }
            finally {
                this.touch();
            }
        }
        /** Import external capabilities into DSH. */
        async importCapabilities(keys, target) {
            try {
                return await this.deps.installs.importCapabilities(parseKeys(keys), parseTarget(target));
            }
            finally {
                this.touch();
            }
        }
        /** Put one recycle-bin item back. */
        async restoreTrash(id) {
            try {
                return await this.deps.trash.restore(readString(id, 'id', 80));
            }
            finally {
                this.touch();
            }
        }
        /** Delete one recycle-bin item permanently. */
        async discardTrash(id) {
            try {
                return await this.deps.trash.discard(readString(id, 'id', 80));
            }
            finally {
                this.touch();
            }
        }
        /** Redeem one undo token. */
        async undo(token) {
            try {
                const status = await this.deps.undo.undo(readString(token, 'token', 128));
                return { status };
            }
            finally {
                this.touch();
            }
        }
        /** Force the next observation to rebuild and wake every watcher. */
        async refresh() {
            try {
                await this.deps.skills.refresh();
            }
            catch {
                // An unreadable registry surfaces on the next page build.
            }
            this.touch();
        }
        /** End every stream and watcher; called from the plugin's disposal effect. */
        dispose() {
            this.lifetime.abort(new Error('capability-hub disposed'));
            this.watchers.clear();
        }
    };
})();
export { CapabilityHubRemote };
//# sourceMappingURL=remote.js.map