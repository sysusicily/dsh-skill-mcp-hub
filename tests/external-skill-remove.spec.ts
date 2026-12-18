/**
 * External skill uninstall: only a direct child of a known skill root moves
 * to the trash, and a symlink that leaves the root is not a skill we remove.
 */
import { mkdtemp, mkdir, readFile, readdir, realpath, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { ActivityLog } from '../src/host/activity.js'
import { ExternalSkillRemover } from '../src/host/external-skills.js'
import type { AgentContext } from '../src/host/interop/agents.js'
import { ExternalScanner } from '../src/host/interop/scan.js'
import { SerialQueue } from '../src/host/util.js'
import { UndoRegistry } from '../src/host/undo.js'

const skillMarkdown = (name: string, description = '') => `---\nname: ${name}\ndescription: ${description}\n---\n# ${name}\n`

async function write(path: string, text: string): Promise<void> {
  await mkdir(join(path, '..'), { recursive: true })
  await writeFile(path, text, 'utf8')
}

describe('ExternalSkillRemover', () => {
  let home: string

  afterEach(async () => {
    if (home !== undefined) await rm(home, { recursive: true, force: true })
  })

  function build(context: AgentContext): { remover: ExternalSkillRemover; undo: UndoRegistry } {
    const undo = new UndoRegistry()
    return {
      undo,
      remover: new ExternalSkillRemover({
        scanner: new ExternalScanner(context),
        context,
        queue: new SerialQueue(),
        undo,
        activity: new ActivityLog(),
        trashRoot: join(home, 'trash'),
      }),
    }
  }

  it('moves a Claude skill to the trash and restores it on undo', async () => {
    home = await mkdtemp(join(tmpdir(), 'dsh-ch-ext-skill-'))
    const context: AgentContext = {
      home,
      agentsHome: join(home, '.agents'),
      cwd: join(home, 'project'),
      extra: {},
    }
    const skill = join(home, '.claude', 'skills', 'review', 'SKILL.md')
    await write(skill, skillMarkdown('review', 'R'))
    const { remover, undo } = build(context)

    const content = await remover.content('claude', 'review')
    expect(content.path).toBe(await realpath(skill))
    expect(content.markdown).toContain('name: review')

    const result = await remover.remove('claude', 'review')
    expect(result.message).toContain('Claude Code')
    await expect(readFile(skill, 'utf8')).rejects.toThrow()
    const trashed = await readdir(join(home, 'trash'))
    expect(trashed.some(entry => entry.includes('review'))).toBe(true)

    await undo.undo(result.undoToken as string)
    expect(await readFile(skill, 'utf8')).toContain('name: review')
  })

  it('unlinks a symlinked skill and leaves the target folder in place', async () => {
    home = await mkdtemp(join(tmpdir(), 'dsh-ch-ext-skill-'))
    const context: AgentContext = {
      home,
      agentsHome: join(home, '.agents'),
      cwd: join(home, 'project'),
      extra: {},
    }
    const outside = join(home, 'outside', 'secret', 'SKILL.md')
    const link = join(home, '.claude', 'skills', 'secret')
    await write(outside, skillMarkdown('secret', 'S'))
    await mkdir(join(home, '.claude', 'skills'), { recursive: true })
    await symlink(join(home, 'outside', 'secret'), link)
    const { remover, undo } = build(context)

    const content = await remover.content('claude', 'secret')
    expect(content.markdown).toContain('name: secret')

    const result = await remover.remove('claude', 'secret')
    expect(result.ok).toBe(true)
    await expect(readFile(link, 'utf8')).rejects.toThrow()
    expect(await readFile(outside, 'utf8')).toContain('name: secret')

    await undo.undo(result.undoToken as string)
    expect(await readFile(join(link, 'SKILL.md'), 'utf8')).toContain('name: secret')
    expect(await readFile(outside, 'utf8')).toContain('name: secret')
  })

  it('removes a global ~/.agents skill and refuses a project skill', async () => {
    home = await mkdtemp(join(tmpdir(), 'dsh-ch-ext-skill-'))
    const context: AgentContext = {
      home,
      agentsHome: join(home, '.agents'),
      cwd: join(home, 'project'),
      extra: {},
    }
    const globalSkill = join(home, '.agents', 'skills', 'grill-me', 'SKILL.md')
    const projectSkill = join(home, 'project', '.claude', 'skills', 'local', 'SKILL.md')
    await write(globalSkill, skillMarkdown('grill-me', 'G'))
    await write(projectSkill, skillMarkdown('local', 'L'))
    const { remover } = build(context)

    const removed = await remover.remove('cursor', 'grill-me')
    expect(removed.ok).toBe(true)
    await expect(readFile(globalSkill, 'utf8')).rejects.toThrow()

    await expect(remover.remove('claude', 'local')).rejects.toThrow(/项目目录/)
    expect(await readFile(projectSkill, 'utf8')).toContain('name: local')
  })

  it('refuses Cursor and Antigravity built-in skills and still removes a user skill', async () => {
    home = await mkdtemp(join(tmpdir(), 'dsh-ch-ext-skill-'))
    const context: AgentContext = {
      home,
      agentsHome: join(home, '.agents'),
      cwd: join(home, 'project'),
      extra: {},
    }
    const builtin = join(home, '.cursor', 'skills-cursor', 'create-rule', 'SKILL.md')
    const userSkill = join(home, '.cursor', 'skills', 'review', 'SKILL.md')
    const antigravity = join(home, '.gemini', 'antigravity', 'builtin', 'contrib', 'skills', 'agy-builtin', 'SKILL.md')
    await write(builtin, skillMarkdown('create-rule', 'built in'))
    await write(userSkill, skillMarkdown('review', 'user'))
    await write(antigravity, skillMarkdown('agy-builtin', 'built in'))
    const { remover } = build(context)

    await expect(remover.remove('cursor', 'create-rule')).rejects.toThrow(/内置技能/)
    expect(await readFile(builtin, 'utf8')).toContain('name: create-rule')
    await expect(remover.remove('antigravity', 'agy-builtin')).rejects.toThrow(/内置技能/)
    expect(await readFile(antigravity, 'utf8')).toContain('name: agy-builtin')

    const removed = await remover.remove('cursor', 'review')
    expect(removed.ok).toBe(true)
    await expect(readFile(userSkill, 'utf8')).rejects.toThrow()
  })
})
