/**
 * Read-only skill discovery for other agents. Only `SKILL.md` bundles and flat
 * `.md` files directly under a known root are read; nothing recurses further.
 */
import { lstat, readdir, realpath, stat } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import { parse as parseYaml } from 'yaml'
import { isSkillName, normalizeSkillKey } from '../../shared/keys.js'
import type { SkillContentView } from '../../shared/types.js'
import { assertInside, listDirectory, MAX_SKILL_BYTES, mtimeOf, readFileIfPresent, SKILL_CONTENT_LIMIT } from '../util.js'

/** One skill found on disk. */
export interface ScannedSkill {
  name: string
  description: string
  path: string
  source: 'directory' | 'file'
  modelInvocable: boolean
  userInvocable: boolean
  bodyExcerpt: string
  mtime: number
  /** Root the skill was found under. */
  root: string
}

/** A skill root's scan outcome. */
export interface SkillRootScan {
  root: string
  skills: ScannedSkill[]
  warnings: string[]
  available: boolean
}

/** Parsed frontmatter plus body. */
export interface SkillDocument {
  name?: string
  description?: string
  modelInvocable: boolean
  userInvocable: boolean
  body: string
  frontmatter: Record<string, unknown>
}

/**
 * Split and parse a `SKILL.md` frontmatter header.
 * @param text - file contents.
 * @returns parsed metadata and the body.
 */
export function parseSkillDocument(text: string): SkillDocument {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text)
  if (match === null) {
    return { modelInvocable: true, userInvocable: true, body: text, frontmatter: {} }
  }
  let frontmatter: Record<string, unknown> = {}
  try {
    const parsed = parseYaml(match[1] ?? '')
    if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
      frontmatter = parsed as Record<string, unknown>
    }
  } catch {
    frontmatter = {}
  }
  const name = typeof frontmatter.name === 'string' ? frontmatter.name : undefined
  const description = typeof frontmatter.description === 'string' ? frontmatter.description : undefined
  const disableModel = frontmatter['disable-model-invocation']
  const userInvocable = frontmatter['user-invocable']
  return {
    ...(name === undefined ? {} : { name }),
    ...(description === undefined ? {} : { description }),
    modelInvocable: disableModel !== true,
    userInvocable: userInvocable !== false,
    body: match[2] ?? '',
    frontmatter,
  }
}

/**
 * Turn a skill file into the bounded definition the drawer shows.
 * @param name - skill name.
 * @param path - file that was read.
 * @param text - file contents.
 * @returns frontmatter plus a truncated body.
 */
export function formatSkillContent(name: string, path: string, text: string): SkillContentView {
  const limited = text.slice(0, MAX_SKILL_BYTES)
  const document = parseSkillDocument(limited)
  const truncated = document.body.length > SKILL_CONTENT_LIMIT || text.length > MAX_SKILL_BYTES
  const markdown = `---\n${Object.entries(document.frontmatter)
    .map(([key, value]) => `${key}: ${typeof value === 'string' ? value : JSON.stringify(value)}`)
    .join('\n')}\n---\n\n${document.body.slice(0, SKILL_CONTENT_LIMIT)}`
  return {
    name,
    description: document.description ?? bodyExcerpt(document.body),
    markdown,
    truncated,
    path,
  }
}

/**
 * Summarize the first non-empty body lines for a card.
 * @param body - markdown body.
 * @param limit - maximum characters.
 * @returns the excerpt.
 */
export function bodyExcerpt(body: string, limit = 220): string {
  const compact = body
    .replaceAll(/```[\s\S]*?```/g, '')
    .replaceAll(/^#{1,6}\s+/gm, '')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join(' ')
  return compact.slice(0, limit)
}

async function readSkillAt(path: string, root: string, source: 'directory' | 'file'): Promise<ScannedSkill | undefined> {
  // A skill directory may itself be a symlink to a folder outside the scanned
  // root; that is a normal way to share one skill across agents. The
  // instruction file still has to stay inside the resolved skill folder.
  // A flat `.md` file, or a `SKILL.md` that is itself a symlink, cannot leave
  // the folder that owns it.
  let real: string
  try {
    real = await realpath(path)
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code
    if (code === 'ENOENT' || code === 'ENOTDIR') return undefined
    throw error
  }
  if (source === 'file') {
    assertInside(root, real)
  } else {
    let skillDir: string
    try {
      skillDir = await realpath(dirname(path))
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code
      if (code === 'ENOENT' || code === 'ENOTDIR') return undefined
      throw error
    }
    assertInside(skillDir, real)
  }
  const text = await readFileIfPresent(real, MAX_SKILL_BYTES)
  if (text === undefined) return undefined
  const document = parseSkillDocument(text)
  const fallback = source === 'directory' ? basename(join(real, '..')) : basename(real, '.md')
  const name = document.name ?? fallback
  if (!isSkillName(name)) return undefined
  const mtime = (await mtimeOf(real)) ?? 0
  return {
    name,
    description: document.description ?? '',
    path: real,
    source,
    modelInvocable: document.modelInvocable,
    userInvocable: document.userInvocable,
    bodyExcerpt: bodyExcerpt(document.body),
    mtime,
    root,
  }
}

/**
 * Scan one skill root for bundles and flat files.
 * @param root - directory to scan (one level).
 * @param skillName - optional single skill filter.
 * @returns the skills found, warnings, and whether the root exists.
 */
export async function scanSkillRoot(root: string, skillName?: string): Promise<SkillRootScan> {
  const skills: ScannedSkill[] = []
  const warnings: string[] = []
  let available = false
  try {
    const info = await lstat(root)
    // A skill *root* that is itself a symlink stays unread, so a project
    // `.claude/skills` link to `.agents/skills` is not treated as Claude's.
    // Individual skill folders inside a real root may be symlinks.
    if (info.isSymbolicLink() || !info.isDirectory()) return { root, skills, warnings, available }
    available = true
  } catch {
    return { root, skills, warnings, available }
  }
  let realRoot: string
  try {
    realRoot = await realpath(root)
  } catch (error) {
    warnings.push(`${root}：${error instanceof Error ? error.message : String(error)}`)
    return { root, skills, warnings, available }
  }

  const entries = await listDirectory(root)
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue
    const full = join(root, entry.name)
    try {
      if (entry.directory) {
        if (skillName !== undefined && normalizeSkillKey(skillName) !== normalizeSkillKey(entry.name)) continue
        const skill = await readSkillAt(join(full, 'SKILL.md'), realRoot, 'directory')
        if (skill !== undefined) skills.push(skill)
      } else if (entry.name.endsWith('.md')) {
        const name = basename(entry.name, '.md')
        if (skillName !== undefined && normalizeSkillKey(skillName) !== normalizeSkillKey(name)) continue
        const skill = await readSkillAt(full, realRoot, 'file')
        if (skill !== undefined) skills.push(skill)
      }
    } catch (error) {
      warnings.push(`${full}：${error instanceof Error ? error.message : String(error)}`)
    }
  }
  return { root, skills, warnings, available }
}

/**
 * Scan several roots, folding duplicates by normalized name with earlier roots winning.
 * @param roots - directories in precedence order.
 * @returns a map keyed by normalized skill name.
 */
export async function scanSkillRoots(roots: readonly string[]): Promise<{ skills: Map<string, ScannedSkill>; warnings: string[]; available: Map<string, boolean> }> {
  const skills = new Map<string, ScannedSkill>()
  const warnings: string[] = []
  const available = new Map<string, boolean>()
  for (const root of roots) {
    const scan = await scanSkillRoot(root)
    available.set(root, scan.available)
    warnings.push(...scan.warnings)
    for (const skill of scan.skills) {
      const key = normalizeSkillKey(skill.name)
      if (!skills.has(key)) skills.set(key, skill)
    }
  }
  return { skills, warnings, available }
}

/**
 * Read a directory listing only to confirm a path is not a symlink escape.
 * @param path - candidate path.
 * @returns whether it is a directory.
 */
export async function isDirectory(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isDirectory()
  } catch {
    return false
  }
}

/** Re-export for callers that only need the entry list. */
export { readdir as readdirRaw }
