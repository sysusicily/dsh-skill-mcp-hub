// @vitest-environment happy-dom
/**
 * Client component tests: cards keep read-only controls visible but disabled,
 * the drawer renders real tabs and the dsh-only matrix, dialogs pin the target
 * to DSH, and toasts expose the undo action.
 */
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CapabilityCard } from '../src/shell/components/CapabilityCard.js'
import { Sidebar } from '../src/shell/components/Sidebar.js'
import { Drawer } from '../src/shell/components/Drawer.js'
import { DialogHost, Toasts } from '../src/shell/components/Dialogs.js'
import { Toolbar } from '../src/shell/components/Toolbar.js'
import type { HubState, HubStore } from '../src/shell/store.js'
import { DEFAULT_FILTER } from '../src/shared/filter.js'
import { READ_ONLY_HINT, DSH_ONLY_HINT } from '../src/shell/view.js'
import type { AgentView, CapabilityItem, HubSnapshot } from '../src/shared/types.js'

afterEach(() => cleanup())

const dsh: AgentView = {
  id: 'dsh', name: 'DeepSeek Harness', short: 'DSH', color: '#0e6b60', sub: '当前 profile',
  root: 'cordis.patch.yml', writable: true, available: true,
}
const cursor: AgentView = {
  id: 'cursor', name: 'Cursor', short: 'CU', color: '#3a5d94', sub: '~/.cursor',
  root: '~/.cursor/mcp.json', writable: false, available: true,
}
const claude: AgentView = {
  id: 'claude', name: 'Claude Code', short: 'CC', color: '#b2623c', sub: '~/.claude',
  root: '~/.claude/settings.json', writable: false, available: false,
}

function item(patch: Partial<CapabilityItem> = {}): CapabilityItem {
  return {
    key: 'mcp:github',
    kind: 'mcp',
    name: 'GitHub',
    description: 'GitHub MCP server',
    status: 'connected',
    source: 'user-dsh',
    sourceLabel: 'DSH · Profile Patch',
    owner: 'dsh',
    target: 'npx server',
    transport: 'stdio',
    tools: [{ name: 'search', description: 'search' }, { name: 'issues', description: 'issues' }],
    toolCount: 2,
    toolCountKnown: true,
    redactedFields: [],
    needsCredential: false,
    installedScopes: ['dsh', 'cursor'],
    managed: { canEdit: true, canToggle: true, canRestart: true, canRemove: true },
    ...patch,
  }
}

function snapshot(items: CapabilityItem[]): HubSnapshot {
  return {
    revision: 'r', generatedAt: 1, agents: [dsh, cursor], items, activity: [], trash: [],
    bridgeMissingCount: 0, warnings: [], credentialsAvailable: true,
  }
}

function state(patch: Partial<HubState> = {}): HubState {
  return {
    snapshot: snapshot([item()]),
    connection: 'live',
    error: null,
    filter: DEFAULT_FILTER,
    queryDraft: '',
    listView: 'list',
    globalOpen: false,
    selectedKey: null,
    drawerOpen: false,
    drawerTab: 'overview',
    modal: null,
    installKind: 'mcp',
    installTab: 'paste',
    pending: new Set(),
    toasts: [],
    ...patch,
  }
}

function store(): HubStore {
  return {
    openItem: vi.fn(),
    toggle: vi.fn(async () => {}),
    restart: vi.fn(async () => {}),
    openUninstall: vi.fn(),
    openTrash: vi.fn(),
    restoreTrash: vi.fn(async () => {}),
    discardTrash: vi.fn(async () => {}),
    installKey: vi.fn(async () => {}),
    installAll: vi.fn(async () => {}),
    undo: vi.fn(async () => {}),
    closeDrawer: vi.fn(),
    setDrawerTab: vi.fn(),
    closeModal: vi.fn(),
    confirmRemove: vi.fn(async () => {}),
    setInstallTab: vi.fn(),
    setInstallKind: vi.fn(),
    setType: vi.fn(),
    setStatus: vi.fn(),
    setSort: vi.fn(),
    setBridge: vi.fn(),
    setListView: vi.fn(),
    toast: vi.fn(),
    parseMcpConfig: vi.fn(async () => ({ token: 't', items: [], warnings: [] })),
    listCatalog: vi.fn(async () => []),
    installParsed: vi.fn(async () => {}),
    installSkill: vi.fn(async () => {}),
    mcpDraft: vi.fn(async () => ({
      name: 'GitHub', transport: 'stdio' as const,
      config: { command: 'npx', args: ['server'], env: { TOKEN: '${credential:CH_GITHUB_ENV_TOKEN}' } },
      credentialFields: ['env.TOKEN'], hasStoredSecrets: false,
    })),
    updateMcp: vi.fn(async () => {}),
    skillContent: vi.fn(async () => ({ name: 'x', description: '', markdown: '# x', truncated: false })),
  } as unknown as HubStore
}

describe('CapabilityCard', () => {
  it('shows installed scopes and one DSH install chip, not a plus per agent', () => {
    const actions = store()
    const externalOnly = item({
      key: 'mcp:linear', name: 'Linear', owner: 'cursor', installedScopes: ['cursor'],
      status: 'configured', managed: { canEdit: false, canToggle: false, canRestart: false, canRemove: false, readOnlyReason: 'external' },
    })
    render(<CapabilityCard item={externalOnly} agents={[dsh, cursor, claude]} store={actions} bridgeMissing={false} />)
    expect(screen.getByRole('button', { name: '查看 Linear 详情' })).toBeTruthy()
    const install = screen.getByRole('button', { name: '安装到 DeepSeek Harness' })
    expect((install as HTMLButtonElement).disabled).toBe(false)
    expect(install.textContent).toBe('+ DSH')
    const readonly = screen.getByRole('button', { name: `Cursor已安装。${READ_ONLY_HINT}` })
    expect((readonly as HTMLButtonElement).disabled).toBe(true)
    expect(readonly.textContent).toBe('CU')
    expect(screen.queryByRole('button', { name: /Claude Code/ })).toBeNull()
    const toggle = screen.getByRole('switch', { name: '启用 Linear' })
    expect((toggle as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole('button', { name: '重启 Linear' }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole('button', { name: '卸载 Linear' }) as HTMLButtonElement).disabled).toBe(true)
  })

  it('uninstalls an external skill and keeps a bundled skill locked', () => {
    const actions = store()
    const externalSkill = item({
      key: 'skill:review', kind: 'skill', name: 'review', owner: 'cursor', installedScopes: ['cursor'],
      status: 'configured', source: 'external', sourceLabel: 'Cursor',
      managed: { canEdit: false, canToggle: false, canRestart: false, canRemove: true, readOnlyReason: 'external' },
      skill: { path: '/cursor/skills/review/SKILL.md', modelInvocable: true, userInvocable: true, source: 'external' },
    })
    const { unmount } = render(<CapabilityCard item={externalSkill} agents={[dsh, cursor]} store={actions} bridgeMissing={false} />)
    const uninstall = screen.getByRole('button', { name: '卸载 review' }) as HTMLButtonElement
    expect(uninstall.disabled).toBe(false)
    fireEvent.click(uninstall)
    expect(actions.openUninstall).toHaveBeenCalledWith('skill:review')
    const chip = screen.getByRole('button', { name: '从 Cursor 卸载' }) as HTMLButtonElement
    expect(chip.disabled).toBe(false)
    fireEvent.click(chip)
    expect(actions.openUninstall).toHaveBeenCalledWith('skill:review', 'cursor')
    unmount()

    const bundled = item({
      key: 'skill:gamma', kind: 'skill', name: 'gamma', installedScopes: ['dsh'],
      source: 'bundled', sourceLabel: 'DSH · Bundled',
      managed: { canEdit: false, canToggle: true, canRestart: true, canRemove: false },
      skill: { modelInvocable: true, userInvocable: true, source: 'bundled' },
    })
    render(<CapabilityCard item={bundled} agents={[dsh, cursor]} store={actions} bridgeMissing={false} />)
    const locked = screen.getByRole('button', { name: '卸载 gamma' }) as HTMLButtonElement
    expect(locked.disabled).toBe(true)
    expect(locked.title).toBe('DSH Bundled 技能不能卸载')
  })

  it('keeps another agent built-in skill locked and leaves the user copy removable', () => {
    const actions = store()
    const builtin = item({
      key: 'skill:create-rule', kind: 'skill', name: 'create-rule', owner: 'cursor', installedScopes: ['cursor'],
      sourceLabel: 'Cursor · 内置',
      managed: { canEdit: false, canToggle: false, canRestart: false, canRemove: false, readOnlyReason: 'builtin' },
      removableScopes: [],
      skill: { modelInvocable: true, userInvocable: true, source: 'builtin' },
    })
    render(<CapabilityCard item={builtin} agents={[dsh, cursor]} store={actions} bridgeMissing={false} />)
    const locked = screen.getByRole('button', { name: '卸载 create-rule' }) as HTMLButtonElement
    expect(locked.disabled).toBe(true)
    expect(locked.title).toBe('内置技能不能卸载')
    const chip = screen.getByRole('button', { name: '内置技能不能卸载' }) as HTMLButtonElement
    expect(chip.disabled).toBe(true)
    expect(chip.textContent).toBe('CU')
  })

  it('keeps a DSH-only card to the DSH chip', () => {
    render(<CapabilityCard item={item({ installedScopes: ['dsh'] })} agents={[dsh, cursor, claude]} store={store()} bridgeMissing={false} />)
    expect(screen.getByRole('button', { name: '从 DeepSeek Harness 卸载' }).textContent).toBe('DSH')
    expect(screen.queryByRole('button', { name: /Cursor/ })).toBeNull()
    expect(screen.queryByRole('button', { name: /Claude Code/ })).toBeNull()
    expect(screen.queryByText('+')).toBeNull()
  })

  it('wires DSH toggle, restart, uninstall and Enter to the store', () => {
    const actions = store()
    render(<CapabilityCard item={item()} agents={[dsh, cursor]} store={actions} bridgeMissing={false} />)
    fireEvent.click(screen.getByRole('switch', { name: '停用 GitHub' }))
    expect(actions.toggle).toHaveBeenCalledWith('mcp:github')
    fireEvent.click(screen.getByRole('button', { name: '重启 GitHub' }))
    expect(actions.restart).toHaveBeenCalledWith(expect.objectContaining({ key: 'mcp:github' }))
    fireEvent.click(screen.getByRole('button', { name: '卸载 GitHub' }))
    expect(actions.openUninstall).toHaveBeenCalledWith('mcp:github')
    fireEvent.keyDown(screen.getByRole('button', { name: '查看 GitHub 详情' }), { key: 'Enter' })
    expect(actions.openItem).toHaveBeenCalledWith('mcp:github')
  })

  it('offers 引入 only for missing external items in the bridge view', () => {
    const actions = store()
    const externalOnly = item({
      key: 'mcp:linear', name: 'Linear', owner: 'cursor', installedScopes: ['cursor'], status: 'configured',
    })
    render(<CapabilityCard item={externalOnly} agents={[dsh, cursor]} store={actions} bridgeMissing />)
    fireEvent.click(screen.getByRole('button', { name: '引入' }))
    expect(actions.installKey).toHaveBeenCalledWith('mcp:linear')
    fireEvent.click(screen.getByRole('button', { name: '安装到 DeepSeek Harness' }))
    expect(actions.installKey).toHaveBeenCalledTimes(2)
  })

  it('shows an in-progress import on + DSH and 引入', () => {
    const actions = store()
    const externalOnly = item({
      key: 'mcp:linear', name: 'Linear', owner: 'cursor', installedScopes: ['cursor'], status: 'configured',
    })
    render(<CapabilityCard item={externalOnly} agents={[dsh, cursor]} store={actions} bridgeMissing pending />)
    const install = screen.getByRole('button', { name: '引入中…' })
    const chip = screen.getByRole('button', { name: '正在把 Linear 引入 DeepSeek Harness' })
    expect((install as HTMLButtonElement).disabled).toBe(true)
    expect((chip as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(install)
    fireEvent.click(chip)
    expect(actions.installKey).not.toHaveBeenCalled()
  })

  it('shows each skill copy’s own source after it is imported into DSH', () => {
    const opencode: AgentView = {
      id: 'opencode', name: 'OpenCode', short: 'OC', color: '#5b6f9c', sub: '~/.config/opencode',
      root: '~/.config/opencode/opencode.json', writable: false, available: true,
    }
    const skill = item({
      key: 'skill:caveman-help', kind: 'skill', name: 'caveman-help',
      description: 'Quick-reference card', status: 'enabled', tools: [], toolCountKnown: false,
      source: 'user-dsh', sourceLabel: 'DSH · User', owner: 'dsh',
      target: '/Users/soso/.dsh/skills/caveman-help/SKILL.md',
      installedScopes: ['dsh', 'opencode'],
      skill: {
        path: '/Users/soso/.dsh/skills/caveman-help/SKILL.md',
        modelInvocable: false, userInvocable: true, source: 'user-dsh',
      },
      skillPlaces: [
        {
          agent: 'dsh', source: 'user-dsh', sourceLabel: 'DSH · User',
          target: '/Users/soso/.dsh/skills/caveman-help/SKILL.md',
          skill: {
            path: '/Users/soso/.dsh/skills/caveman-help/SKILL.md',
            modelInvocable: false, userInvocable: true, source: 'user-dsh',
          },
        },
        {
          agent: 'opencode', source: '/Users/soso/.config/opencode/skills/caveman-help/SKILL.md', sourceLabel: 'OpenCode',
          target: '/Users/soso/.config/opencode/skills/caveman-help/SKILL.md',
          skill: {
            path: '/Users/soso/.config/opencode/skills/caveman-help/SKILL.md',
            modelInvocable: true, userInvocable: true, source: 'external',
          },
        },
      ],
    })
    const { unmount } = render(
      <CapabilityCard
        item={skill}
        agents={[dsh, opencode]}
        store={store()}
        bridgeMissing={false}
        filter={{ ...DEFAULT_FILTER, scope: 'other', agent: 'opencode' }}
      />,
    )
    expect(screen.getByText('OpenCode')).toBeTruthy()
    expect(screen.queryByText('DSH · User')).toBeNull()
    expect(screen.queryByText('模型不可调用')).toBeNull()
    unmount()

    const { unmount: unmountAll } = render(
      <CapabilityCard
        item={skill}
        agents={[dsh, opencode]}
        store={store()}
        bridgeMissing={false}
        filter={{ ...DEFAULT_FILTER, scope: 'other', agent: 'all' }}
      />,
    )
    expect(screen.getByText('OpenCode')).toBeTruthy()
    expect(screen.queryByText('DSH · User')).toBeNull()
    unmountAll()

    render(
      <CapabilityCard
        item={skill}
        agents={[dsh, opencode]}
        store={store()}
        bridgeMissing={false}
        filter={{ ...DEFAULT_FILTER, scope: 'dsh' }}
      />,
    )
    expect(screen.getByText('DSH · User')).toBeTruthy()
    expect(screen.queryByText('OpenCode')).toBeNull()
    expect(screen.getByText('模型不可调用')).toBeTruthy()
  })

  it('shows the synced badge for DSH-installed items in the bridge view', () => {
    render(<CapabilityCard item={item()} agents={[dsh, cursor]} store={store()} bridgeMissing />)
    expect(screen.getByText('已同步到 DSH')).toBeTruthy()
  })
})

describe('Toolbar', () => {
  it('offers only the Skill and MCP tabs in that order, with Skill active by default', () => {
    const actions = store()
    render(<Toolbar state={state()} store={actions} visible={[]} />)
    const group = screen.getByRole('group', { name: '能力类型' })
    const labels = Array.from(group.querySelectorAll('button')).map(button => button.textContent)
    expect(labels).toEqual(['Skill', 'MCP'])
    expect((screen.getByRole('button', { name: 'Skill' }) as HTMLButtonElement).className).toBe('active')
    expect((screen.getByRole('button', { name: 'MCP' }) as HTMLButtonElement).className).not.toBe('active')
  })

  it('switches tabs and keeps the status select in sync', () => {
    const actions = store()
    const { rerender } = render(<Toolbar state={state()} store={actions} visible={[]} />)
    fireEvent.click(screen.getByRole('button', { name: 'Skill' }))
    expect(actions.setType).toHaveBeenCalledWith('skill')

    const skillState = state({ filter: { ...DEFAULT_FILTER, type: 'skill' } })
    rerender(<Toolbar state={skillState} store={actions} visible={[]} />)
    expect((screen.getByRole('button', { name: 'Skill' }) as HTMLButtonElement).className).toBe('active')
    const options = screen.getByRole('combobox', { name: '状态筛选' }).querySelectorAll('option')
    expect(Array.from(options).map(option => option.textContent)).toEqual(['全部状态', '已启用', '已停用'])
  })
})

describe('Drawer', () => {
  it('renders MCP tabs, real tool count and the read-only matrix', () => {
    const actions = store()
    const current = state({ selectedKey: 'mcp:github', drawerOpen: true })
    const { unmount } = render(<Drawer state={current} store={actions} />)
    expect(screen.getByRole('dialog', { name: '能力详情' })).toBeTruthy()
    expect(screen.getByRole('tab', { name: '工具 (2)' })).toBeTruthy()
    fireEvent.click(screen.getByRole('tab', { name: '配置' }))
    expect(actions.setDrawerTab).toHaveBeenCalledWith('config')
    fireEvent.click(screen.getByRole('tab', { name: '安装范围' }))
    expect(actions.setDrawerTab).toHaveBeenCalledWith('scope')
    unmount()

    const scope = state({ selectedKey: 'mcp:github', drawerOpen: true, drawerTab: 'scope' })
    render(<Drawer state={scope} store={actions} />)
    expect(screen.getByText('Cursor')).toBeTruthy()
    const readonly = screen.getAllByRole('button', { name: READ_ONLY_HINT })
    expect(readonly.length).toBe(1)
    expect((readonly[0] as HTMLButtonElement).disabled).toBe(true)
  })

  it('lists agents present on this machine and summarizes the rest', () => {
    const actions = store()
    const scope = state({
      selectedKey: 'mcp:github',
      drawerOpen: true,
      drawerTab: 'scope',
      snapshot: { ...snapshot([item({ installedScopes: ['dsh'] })]), agents: [dsh, cursor, claude] },
    })
    render(<Drawer state={scope} store={actions} />)
    expect(screen.getByText('DeepSeek Harness')).toBeTruthy()
    expect(screen.getByText('Cursor')).toBeTruthy()
    expect(screen.getByText('未安装')).toBeTruthy()
    expect(screen.queryByText('Claude Code')).toBeNull()
    expect(screen.getByText('另外 1 个 Agent 在本机没有配置，不在这里列出。')).toBeTruthy()
  })

  it('renders an editable form for inserted MCP rows and saves it', async () => {
    const actions = store()
    const current = state({ selectedKey: 'mcp:github', drawerOpen: true, drawerTab: 'config' })
    render(<Drawer state={current} store={actions} />)

    const command = await screen.findByDisplayValue('npx')
    expect((command as HTMLInputElement).value).toBe('npx')
    expect((await screen.findByDisplayValue('server')) as HTMLTextAreaElement).toBeTruthy()
    expect(screen.getByText(/凭据字段 env\.TOKEN/)).toBeTruthy()

    fireEvent.change(command, { target: { value: 'node' } })
    fireEvent.click(screen.getByRole('button', { name: '保存配置' }))
    await waitFor(() => expect(actions.updateMcp).toHaveBeenCalled())
    expect(actions.updateMcp).toHaveBeenCalledWith('GitHub', expect.objectContaining({
      name: 'GitHub', transport: 'stdio', command: 'node', args: ['server'],
      env: { TOKEN: '${credential:CH_GITHUB_ENV_TOKEN}' },
    }))
  })

  it('renders Skill tabs and loads the definition', async () => {
    const actions = store()
    const skill = item({
      key: 'skill:review', kind: 'skill', name: 'Review', status: 'enabled', tools: [],
      skill: { modelInvocable: true, userInvocable: false, source: 'user-dsh' },
      managed: { canEdit: false, canToggle: true, canRestart: true, canRemove: true },
    })
    const current = state({
      snapshot: snapshot([skill]),
      selectedKey: skill.key,
      drawerOpen: true,
      drawerTab: 'config',
    })
    render(<Drawer state={current} store={actions} />)
    expect(screen.queryByRole('tab', { name: /工具/ })).toBeNull()
    expect(screen.getByRole('tab', { name: '定义' })).toBeTruthy()
    expect((screen.getByRole('button', { name: '重启' }) as HTMLButtonElement).disabled).toBe(false)
    await waitFor(() => { expect(actions.skillContent).toHaveBeenCalledWith('Review') })
    expect(await screen.findByRole('heading', { name: 'x' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '原文' }))
    expect(screen.getByText((_, element) => element?.tagName === 'PRE' && element.textContent?.includes('# x') === true)).toBeTruthy()
  })

  it('reads a skill definition as prose and keeps the file path copyable', async () => {
    const actions = store()
    actions.skillContent = vi.fn(async () => ({
      name: 'ask-matt',
      description: 'Ask which skill fits',
      markdown: [
        '---',
        'name: ask-matt',
        'description: Ask which skill fits',
        'disable-model-invocation: true',
        'license: Apache-2.0',
        '---',
        '',
        '# Ask Matt',
        '',
        'A **flow** is a path.',
        '',
      ].join('\n'),
      truncated: false,
      path: '/Users/soso/.agents/skills/ask-matt/SKILL.md',
    }))
    const skill = item({
      key: 'skill:ask-matt', kind: 'skill', name: 'ask-matt', description: 'Ask which skill fits',
      status: 'enabled', tools: [], target: '/Users/soso/.agents/skills/ask-matt/SKILL.md',
      skill: { modelInvocable: false, userInvocable: true, source: 'user-dsh' },
      managed: { canEdit: false, canToggle: true, canRestart: true, canRemove: true },
    })
    render(<Drawer state={state({
      snapshot: snapshot([skill]),
      selectedKey: skill.key,
      drawerOpen: true,
      drawerTab: 'config',
    })} store={actions} />)

    expect(await screen.findByText('Ask which skill fits')).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Ask Matt' })).toBeTruthy()
    expect(screen.getByText('flow').tagName).toBe('STRONG')
    expect(screen.getByText('模型不可调用')).toBeTruthy()
    expect(screen.getByText('Apache-2.0')).toBeTruthy()
    expect(screen.getByText('SKILL.md')).toBeTruthy()
    expect(screen.queryByText(/\*\*flow\*\*/)).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: '复制路径' }))
    await waitFor(() => { expect(actions.toast).toHaveBeenCalled() })
    fireEvent.click(screen.getByRole('button', { name: '原文' }))
    expect(screen.getByText((_, element) => element?.tagName === 'PRE' && element.textContent?.includes('disable-model-invocation: true') === true)).toBeTruthy()
  })

  it('shows the other agent path in the overview after the skill is copied into DSH', () => {
    const actions = store()
    const skill = item({
      key: 'skill:review', kind: 'skill', name: 'review', description: 'Review changes',
      status: 'enabled', tools: [],
      source: 'user-dsh', sourceLabel: 'DSH · User', owner: 'dsh',
      target: '/Users/soso/.dsh/skills/review/SKILL.md',
      installedScopes: ['dsh', 'cursor'],
      skill: {
        path: '/Users/soso/.dsh/skills/review/SKILL.md',
        modelInvocable: true, userInvocable: true, source: 'user-dsh',
      },
      skillPlaces: [
        {
          agent: 'dsh', source: 'user-dsh', sourceLabel: 'DSH · User',
          target: '/Users/soso/.dsh/skills/review/SKILL.md',
          skill: { path: '/Users/soso/.dsh/skills/review/SKILL.md', modelInvocable: true, userInvocable: true, source: 'user-dsh' },
        },
        {
          agent: 'cursor', source: '/Users/soso/.cursor/skills/review/SKILL.md', sourceLabel: 'Cursor',
          target: '/Users/soso/.cursor/skills/review/SKILL.md',
          skill: { path: '/Users/soso/.cursor/skills/review/SKILL.md', modelInvocable: false, userInvocable: true, source: 'external' },
        },
      ],
    })
    const { unmount } = render(<Drawer state={state({
      snapshot: snapshot([skill]),
      selectedKey: skill.key,
      drawerOpen: true,
      drawerTab: 'overview',
      filter: { ...DEFAULT_FILTER, scope: 'other', agent: 'cursor' },
    })} store={actions} />)

    expect(screen.getByText('/Users/soso/.cursor/skills/review')).toBeTruthy()
    expect(screen.queryByText('/Users/soso/.dsh/skills/review')).toBeNull()
    expect(screen.getByText('模型不可调用')).toBeTruthy()
    expect(screen.getByText('Skill · Cursor')).toBeTruthy()
    unmount()

    render(<Drawer state={state({
      snapshot: snapshot([skill]),
      selectedKey: skill.key,
      drawerOpen: true,
      drawerTab: 'overview',
    })} store={actions} />)
    expect(screen.getByText('/Users/soso/.dsh/skills/review')).toBeTruthy()
    expect(screen.queryByText('/Users/soso/.cursor/skills/review')).toBeNull()
    expect(screen.getByText('Skill · DSH · User')).toBeTruthy()
  })

  it('loads the viewed agent file on the definition tab', async () => {
    const actions = store()
    const skill = item({
      key: 'skill:review', kind: 'skill', name: 'review', description: 'Review changes',
      status: 'enabled', tools: [],
      owner: 'dsh', target: '/Users/soso/.dsh/skills/review/SKILL.md',
      installedScopes: ['dsh', 'cursor'],
      skillPlaces: [
        {
          agent: 'dsh', source: 'user-dsh', sourceLabel: 'DSH · User',
          target: '/Users/soso/.dsh/skills/review/SKILL.md',
        },
        {
          agent: 'cursor', source: '/Users/soso/.cursor/skills/review/SKILL.md', sourceLabel: 'Cursor',
          target: '/Users/soso/.cursor/skills/review/SKILL.md',
        },
      ],
    })
    render(<Drawer state={state({
      snapshot: snapshot([skill]),
      selectedKey: skill.key,
      drawerOpen: true,
      drawerTab: 'config',
      filter: { ...DEFAULT_FILTER, scope: 'other', agent: 'cursor' },
    })} store={actions} />)
    await waitFor(() => { expect(actions.skillContent).toHaveBeenCalledWith('review', 'cursor') })
  })
})

describe('Dialogs', () => {
  it('pins the install target to DSH and offers MCP sources', () => {
    const actions = store()
    render(<DialogHost state={state({ modal: { kind: 'install' } })} store={actions} />)
    expect(screen.getByRole('dialog', { name: '安装能力' })).toBeTruthy()
    const target = screen.getByLabelText('安装目标（固定为 DeepSeek Harness）') as HTMLSelectElement
    expect(target.value).toBe('dsh')
    expect(target.disabled).toBe(true)
    expect(screen.getAllByText(DSH_ONLY_HINT).length).toBeGreaterThanOrEqual(1)
    for (const label of ['粘贴配置', '本机发现', '内置索引']) {
      expect(screen.getByRole('tab', { name: label })).toBeTruthy()
    }
    expect(screen.queryByRole('tab', { name: '本地 / 压缩包' })).toBeNull()
    fireEvent.click(screen.getByRole('tab', { name: '内置索引' }))
    expect(actions.setInstallTab).toHaveBeenCalledWith('catalog')
    fireEvent.click(screen.getByRole('button', { name: 'Skill' }))
    expect(actions.setInstallKind).toHaveBeenCalledWith('skill')
  })

  it('offers Skill sources when installing a Skill', () => {
    const actions = store()
    render(<DialogHost state={state({ modal: { kind: 'install' }, installKind: 'skill', installTab: 'skill' })} store={actions} />)
    for (const label of ['本地 / 压缩包', '本机发现', '内置索引']) {
      expect(screen.getByRole('tab', { name: label })).toBeTruthy()
    }
    expect(screen.queryByRole('tab', { name: '粘贴配置' })).toBeNull()
    expect(screen.getByText('本地目录 / Git 地址 / SKILL.md 路径')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '上传压缩包' }))
    expect(screen.getByText('点击选择或拖入压缩包')).toBeTruthy()
    expect(screen.getByText(/支持 \.zip \/ \.tar\.gz/)).toBeTruthy()
  })

  it('keeps an archive install failure visible in the dialog until the input changes', async () => {
    const actions = store()
    ;(actions as unknown as { installSkillArchive: unknown }).installSkillArchive = vi.fn(async () => {
      throw new Error('压缩包解压失败：压缩包中未找到 SKILL.md（只包含 docling），它不是 Skill 包')
    })
    const { container } = render(
      <DialogHost state={state({ modal: { kind: 'install' }, installKind: 'skill', installTab: 'skill' })} store={actions} />,
    )
    fireEvent.click(screen.getByRole('button', { name: '上传压缩包' }))
    const input = container.ownerDocument.querySelector('input[type="file"]') as HTMLInputElement
    const file = new File([new Uint8Array([0x1f, 0x8b, 0, 0])], 'docling-v1.6.3-darwin-arm64.tar.gz')
    fireEvent.change(input, { target: { files: [file] } })
    fireEvent.click(screen.getByRole('button', { name: '安装' }))
    expect((await screen.findByRole('alert')).textContent).toContain('它不是 Skill 包')
    fireEvent.click(screen.getByRole('button', { name: '移除' }))
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('shows an empty preview when pasted text has no servers', async () => {
    const actions = store()
    render(<DialogHost state={state({ modal: { kind: 'install' } })} store={actions} />)
    const textarea = screen.getByPlaceholderText(/\{ "mcpServers"/) as HTMLTextAreaElement
    fireEvent.change(textarea, { target: { value: 'not a config' } })
    await waitFor(() => { expect(actions.parseMcpConfig).toHaveBeenCalledWith('not a config') })
    expect(await screen.findByText('未识别到 MCP 配置。请检查格式后重新粘贴。')).toBeTruthy()
    expect((screen.getByRole('button', { name: /安装所选/ }) as HTMLButtonElement).disabled).toBe(true)
  })

  it('confirms uninstall and explains the impact', () => {
    const actions = store()
    render(<DialogHost state={state({ modal: { kind: 'uninstall', key: 'mcp:github' } })} store={actions} />)
    expect(screen.getByRole('dialog', { name: '卸载能力' })).toBeTruthy()
    expect(screen.getByText(/同时还安装在 Cursor/)).toBeTruthy()
    expect(screen.getByText(/Cursor 的配置会保留/)).toBeTruthy()
    expect(screen.getByText(/2 个工具会一起消失/)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '确认卸载' }))
    expect(actions.confirmRemove).toHaveBeenCalled()
  })

  it('does not call a shared agents skill a DeepSeek Harness copy', () => {
    render(<DialogHost state={state({
      modal: { kind: 'uninstall', key: 'skill:grill-me' },
      snapshot: snapshot([item({
        key: 'skill:grill-me',
        kind: 'skill',
        name: 'grill-me',
        source: 'user-agents',
        sourceLabel: 'AGENTS · User',
        installedScopes: ['dsh', 'cursor'],
        tools: [],
        toolCountKnown: false,
        skill: {
          path: '/Users/soso/.agents/skills/grill-me/SKILL.md',
          modelInvocable: true,
          userInvocable: true,
          source: 'user-agents',
        },
      })]),
    })} store={store()} />)
    expect(screen.getByText('此操作移除所有 Agent 共用的这一份技能文件。')).toBeTruthy()
    expect(screen.getByText(/不在 DeepSeek Harness 的技能目录中/)).toBeTruthy()
    expect(screen.getByText(/Cursor 读取的是同一份文件/)).toBeTruthy()
    expect(screen.queryByText(/Cursor 的 Skill 会保留/)).toBeNull()
  })

  it('skips a tool count when the server exposes none', () => {
    render(<DialogHost state={state({
      modal: { kind: 'uninstall', key: 'mcp:github' },
      snapshot: snapshot([item({ tools: [], toolCount: 0, toolCountKnown: true })]),
    })} store={store()} />)
    expect(screen.getByText(/Cursor 的配置会保留/)).toBeTruthy()
    expect(screen.queryByText(/个工具/)).toBeNull()
  })

  it('restores and deletes items from the recycle bin', () => {
    const actions = store()
    const snap = snapshot([])
    snap.trash = [{ id: 'trash-1', kind: 'skill', name: 'review', removedAt: Date.now(), origin: 'DSH · User' }]
    render(<DialogHost state={state({ modal: { kind: 'trash' }, snapshot: snap })} store={actions} />)
    expect(screen.getByRole('dialog', { name: '回收站' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '恢复' }))
    expect(actions.restoreTrash).toHaveBeenCalledWith('trash-1')
    fireEvent.click(screen.getByRole('button', { name: '删除' }))
    expect(actions.discardTrash).toHaveBeenCalledWith('trash-1')
  })

  it('renders the activity log and its empty state', () => {
    const { unmount } = render(<DialogHost state={state({ modal: { kind: 'activity' } })} store={store()} />)
    expect(screen.getByRole('dialog', { name: '操作记录' })).toBeTruthy()
    expect(screen.getByText('还没有操作')).toBeTruthy()
    unmount()

    const withActivity = state({
      modal: { kind: 'activity' },
      snapshot: {
        ...snapshot([]),
        activity: [{ id: 'a1', at: Date.now(), action: 'install', text: '安装 MCP 服务「GitHub」', undoable: true }],
      },
    })
    render(<DialogHost state={withActivity} store={store()} />)
    expect(screen.getByText('安装 MCP 服务「GitHub」')).toBeTruthy()
    expect(screen.getByText('可撤销')).toBeTruthy()
  })
})

describe('Sidebar', () => {
  function sidebarStore(): HubStore {
    return {
      ...store(),
      setScope: vi.fn(),
      setAgent: vi.fn(),
      openActivity: vi.fn(),
      openTrash: vi.fn(),
    } as unknown as HubStore
  }

  it('lists only agents installed on this machine', () => {
    const actions = sidebarStore()
    const page = state({
      filter: { ...DEFAULT_FILTER, scope: 'other' },
      snapshot: { ...snapshot([item()]), agents: [dsh, cursor, claude] },
    })
    render(<Sidebar state={page} store={actions} />)
    const subnav = screen.getByRole('navigation', { name: '能力视图' }).querySelector('.ch-subnav')
    expect(subnav).toBeTruthy()
    expect(within(subnav as HTMLElement).getByRole('button', { name: 'Cursor' })).toBeTruthy()
    expect(within(subnav as HTMLElement).queryByRole('button', { name: 'Claude Code' })).toBeNull()
    expect(actions.setAgent).not.toHaveBeenCalled()
  })

  it('returns to 全部 when the selected agent is not installed', () => {
    const actions = sidebarStore()
    const page = state({
      filter: { ...DEFAULT_FILTER, scope: 'other', agent: 'claude' },
      snapshot: { ...snapshot([item()]), agents: [dsh, cursor, claude] },
    })
    render(<Sidebar state={page} store={actions} />)
    expect(actions.setAgent).toHaveBeenCalledWith('all')
  })

  it('counts each external capability once', () => {
    const page = state({
      snapshot: snapshot([
        item({ installedScopes: ['dsh', 'cursor', 'claude'] }),
        item({ key: 'skill:review', kind: 'skill', name: 'Review', installedScopes: ['cursor'] }),
        item({ key: 'mcp:only-dsh', name: 'Only DSH', installedScopes: ['dsh'] }),
      ]),
    })
    render(<Sidebar state={page} store={sidebarStore()} />)
    const nav = screen.getByRole('navigation', { name: '能力视图' })
    expect(within(within(nav).getByRole('button', { name: /其它 Agent/ })).getByText('2')).toBeTruthy()
    expect(within(within(nav).getByRole('button', { name: /DSH 能力/ })).getByText('2')).toBeTruthy()
    expect(within(nav).getByRole('button', { name: /其它 Agent/ }).querySelector('svg.ch-caret')).toBeTruthy()
    for (const name of [/DSH 能力/, /待引入/]) {
      const button = within(nav).getByRole('button', { name })
      expect(button.querySelector('svg.ch-caret')).toBeNull()
      expect(button.querySelector('.ch-caret-slot')).toBeTruthy()
    }
  })

  it('exposes the full profile path in a hover tip', () => {
    const path = '/Users/soso/.dsh/profiles/desktop/cordis.patch.yml'
    const page = state({
      snapshot: { ...snapshot([item()]), profilePatchPath: path },
    })
    render(<Sidebar state={page} store={sidebarStore()} />)
    const tip = document.querySelector('.ch-path-tip')
    expect(tip?.textContent).toBe(path)
    expect(tip?.getAttribute('role')).toBe('tooltip')
  })

  it('opens the recycle bin from the sidebar', () => {
    const actions = sidebarStore()
    render(<Sidebar state={state()} store={actions} />)
    fireEvent.click(screen.getByRole('button', { name: /回收站/ }))
    expect(actions.openTrash).toHaveBeenCalled()
  })

  it('explains an empty install list', () => {
    const page = state({
      filter: { ...DEFAULT_FILTER, scope: 'other' },
      snapshot: { ...snapshot([]), agents: [dsh, claude] },
    })
    render(<Sidebar state={page} store={sidebarStore()} />)
    expect(screen.getByText('本机未检测到已安装的 Agent')).toBeTruthy()
  })
})

describe('Toasts', () => {
  it('exposes undo only when the Host supplied a token', () => {
    const actions = store()
    const current = state({
      toasts: [
        { id: 1, text: '已移除', tone: 'ok', undoToken: 'u1', expiresAt: Date.now() + 5000 },
        { id: 2, text: '失败原因', tone: 'error', expiresAt: Date.now() + 5000 },
      ],
    })
    render(<Toasts state={current} store={actions} />)
    expect(screen.getByText('已移除')).toBeTruthy()
    expect(screen.getByText('失败原因')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '撤销' }))
    expect(actions.undo).toHaveBeenCalledWith(1)
    expect(screen.getAllByRole('button', { name: '撤销' })).toHaveLength(1)
  })
})
