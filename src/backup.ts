import { bundledCollectionImages, emptyRewatch, imageTypes, maxImageBytes, migrateLegacyEntry, presetFor, readCollectionSnapshot, webUrl, type CollectionRestore, type Entry, type Rewatch } from './collection'
import { memberPhotoVariantForSource, members, releases } from './data'

const format = 'hearts2hearts-archive'
const version = 2
const maxBackupBytes = 100 * 1024 * 1024
type Backup = { entries: Entry[]; rewatch: Rewatch; exportedAt: string }
type PackedEntry = Omit<Entry, 'imageFile'> & { imageFile?: string }

function encodeImage(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

export async function downloadBackup() {
  const { entries, rewatch = emptyRewatch } = await readCollectionSnapshot()
  const packed: PackedEntry[] = []
  let estimatedSize = 0
  for (const { imageFile, ...entry } of entries) {
    estimatedSize += JSON.stringify(entry).length + Math.ceil((imageFile?.size ?? 0) * 4 / 3)
    if (estimatedSize > maxBackupBytes) throw new Error('收藏超过单个备份文件的 100 MB 上限。')
    packed.push({ ...entry, imageFile: imageFile ? await encodeImage(imageFile) : undefined })
  }
  const now = new Date()
  const exportedAt = now.toISOString()
  const json = new Blob([JSON.stringify({ format, version, exportedAt, entries: packed, rewatch })], { type: 'application/json' })
  if (json.size > maxBackupBytes) throw new Error('收藏超过单个备份文件的 100 MB 上限。')
  const url = URL.createObjectURL(json)
  const link = document.createElement('a')
  link.href = url
  const date = new Intl.DateTimeFormat('sv-SE', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
  link.download = `hearts2hearts-backup-${date}.json`
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('备份结构不完整。')
  return value as Record<string, unknown>
}

function string(value: unknown, max: number) {
  if (typeof value !== 'string' || value.length > max) throw new Error('备份中有无效的文字字段。')
  return value
}

function decodeImage(value: unknown): Blob | undefined {
  if (value === undefined) return
  const data = string(value, Math.ceil(maxImageBytes * 4 / 3) + 64)
  const match = /^data:([^;,]+);base64,([a-z0-9+/]+={0,2})$/i.exec(data)
  if (!match || !imageTypes.includes(match[1])) throw new Error('备份中有不支持的图片。')
  const binary = atob(match[2])
  if (binary.length > maxImageBytes) throw new Error('备份中有超过 12 MB 的图片。')
  return new Blob([Uint8Array.from(binary, (char) => char.charCodeAt(0))], { type: match[1] })
}

function unpackEntry(value: unknown, legacy: boolean): Entry {
  const raw = object(value)
  const id = string(raw.id, 100)
  const title = string(raw.title, 100)
  const kind = raw.kind
  const member = string(raw.member, 30)
  const releaseId = raw.releaseId === undefined ? undefined : string(raw.releaseId, 50)
  const date = string(raw.date, 25)
  const url = string(raw.url, 16384)
  const savedImageUrl = string(raw.imageUrl, 16384)
  const imageUrl = memberPhotoVariantForSource(savedImageUrl)?.original ?? savedImageUrl
  const imageFile = decodeImage(raw.imageFile)
  const note = string(raw.note, 1000)
  const { favorite, pinned, createdAt } = raw
  const matchedMember = members.find((person) => person.id === member)?.id
  if (!/^[a-z0-9-]+$/i.test(id) || !title.trim() || (kind !== 'photo' && kind !== 'fancam') ||
    (member && !matchedMember) || (date && !/^\d{4,}-\d{2}-\d{2}$/.test(date)) ||
    ((url || kind === 'fancam') && !webUrl(url)) ||
    (kind === 'photo' && !imageUrl && !imageFile) || typeof favorite !== 'boolean' ||
    (pinned !== undefined && typeof pinned !== 'boolean') || typeof createdAt !== 'number' ||
    !Number.isFinite(createdAt) || createdAt < 0 || (releaseId && !releases.some((release) => release.id === releaseId))) {
    throw new Error('备份中有无效的收藏条目。')
  }
  const entry = { id, kind, title, member: matchedMember ?? '', releaseId, date, url, imageUrl, imageFile, note, favorite, pinned, createdAt } satisfies Entry
  const restored = legacy ? migrateLegacyEntry(entry) : entry
  if (restored.imageUrl && !bundledCollectionImages.has(restored.imageUrl) && !webUrl(restored.imageUrl)) {
    throw new Error('备份中有无效的收藏图片链接。')
  }
  return restored
}

export async function readBackup(file: File): Promise<Backup> {
  if (file.size > maxBackupBytes) throw new Error('请选择 100 MB 以内的备份文件。')
  let payload: unknown
  try { payload = JSON.parse(await file.text()) } catch { throw new Error('无法读取备份，请选择本站导出的 JSON 文件。') }
  const raw = object(payload)
  if (raw.format !== format || (raw.version !== 1 && raw.version !== version) || !Array.isArray(raw.entries)) throw new Error('这是无法识别的备份版本。')
  const exportedAt = string(raw.exportedAt, 50)
  if (!Number.isFinite(Date.parse(exportedAt))) throw new Error('备份日期无效。')
  const entries = raw.entries.map((entry) => unpackEntry(entry, raw.version === 1))
  if (new Set(entries.map(({ id }) => id)).size !== entries.length) throw new Error('备份中包含重复条目。')
  const shelf = raw.rewatch === undefined ? emptyRewatch : object(raw.rewatch)
  const rewatch = { fancamId: string(shelf.fancamId, 100), photoId: string(shelf.photoId, 100), note: string(shelf.note, 420) }
  return { entries, rewatch, exportedAt }
}

const comparedFields = [
  ['kind', '类别'], ['title', '标题'], ['member', '成员'], ['date', '日期'],
  ['url', '出处'], ['imageUrl', '图片链接'], ['releaseId', '所属回归'],
  ['note', '备注'], ['favorite', '喜欢'], ['pinned', '置顶'], ['createdAt', '添加顺序'],
] as const

type ComparedField = typeof comparedFields[number][0]
type Difference = { label: string; local: string; backup: string }

function comparableValue(entry: Readonly<Entry>, field: ComparedField) {
  if (field === 'pinned') return entry.pinned ?? false
  if (field === 'url') return webUrl(entry.url) || entry.url
  if (field === 'imageUrl') return memberPhotoVariantForSource(entry.imageUrl)?.original ?? (webUrl(entry.imageUrl) || entry.imageUrl)
  return entry[field] ?? ''
}

function displayValue(value: string | boolean | number) {
  if (typeof value === 'boolean') return value ? '是' : '否'
  return value === '' ? '（空）' : String(value)
}

function entryDifferences(local: Readonly<Entry>, incoming: Readonly<Entry>): Difference[] {
  return comparedFields.flatMap(([field, label]) => {
    const left = comparableValue(local, field)
    const right = comparableValue(incoming, field)
    return left === right ? [] : [{ label, local: displayValue(left), backup: displayValue(right) }]
  })
}

async function sameImage(local?: Blob, incoming?: Blob) {
  if (local === incoming) return true
  if (!local || !incoming || local.type !== incoming.type || local.size !== incoming.size) return false
  try {
    const [left, right] = await Promise.all([local.arrayBuffer(), incoming.arrayBuffer()])
    const bytes = new Uint8Array(right)
    return new Uint8Array(left).every((byte, index) => byte === bytes[index])
  } catch {
    return undefined
  }
}

function imageDescription(image?: Blob) {
  return image ? `${image.type} · ${image.size.toLocaleString('zh-CN')} B` : '（无上传图片）'
}

function sameRewatch(left: Rewatch, right: Rewatch) {
  return left.fancamId === right.fancamId && left.photoId === right.photoId && left.note === right.note
}

export type RestoreMode = 'merge' | 'migrate' | 'replace'
type EntryChange = { local: Entry; incoming: Entry; differences: Difference[]; imageChanged: boolean; automatic: boolean }
export type BackupPreview = {
  backup: Backup
  local: Awaited<ReturnType<typeof readCollectionSnapshot>>
  added: Entry[]
  same: number
  changes: EntryChange[]
  rewatchConflict: boolean
}

export async function previewBackup(backup: Backup): Promise<BackupPreview> {
  const local = await readCollectionSnapshot()
  const localById = new Map(local.entries.map((entry) => [entry.id, entry]))
  const added: Entry[] = []
  const changes: EntryChange[] = []
  let same = 0
  for (const incoming of backup.entries) {
    const existing = localById.get(incoming.id)
    if (!existing) {
      added.push(incoming)
      continue
    }
    const differences = entryDifferences(existing, incoming)
    const imagesMatch = await sameImage(existing.imageFile, incoming.imageFile)
    if (!imagesMatch) differences.push({
      label: imagesMatch === undefined ? '上传图片内容无法核对' : '上传图片内容',
      local: imageDescription(existing.imageFile),
      backup: imageDescription(incoming.imageFile),
    })
    if (!differences.length) {
      same++
      continue
    }
    const preset = presetFor(existing)
    const automatic = Boolean(preset && incoming.kind === preset.kind && incoming.createdAt === preset.createdAt &&
      !existing.imageFile && !entryDifferences(existing, preset).length)
    changes.push({ local: existing, incoming, differences, imageChanged: !imagesMatch, automatic })
  }
  return { backup, local, added, same, changes, rewatchConflict: Boolean(local.rewatch && !sameRewatch(local.rewatch, backup.rewatch)) }
}

export function planBackupRestore(preview: BackupPreview, mode: RestoreMode, useBackupEntries: ReadonlySet<string>, useBackupRewatch: boolean) {
  const { backup, local, added, changes } = preview
  const replace = mode === 'replace'
  const updates = changes.filter(({ automatic, incoming }) => replace ||
    (mode === 'migrate' && (automatic || useBackupEntries.has(incoming.id))))
  const entries = replace ? backup.entries : [...added, ...updates.map(({ incoming }) => incoming)]
  const finalEntries = new Map((replace ? [] : local.entries).map((entry) => [entry.id, entry]))
  for (const entry of entries) finalEntries.set(entry.id, entry)
  const applyRewatch = replace || local.rewatch === undefined || (mode === 'migrate' && useBackupRewatch)
  let rewatch: Rewatch | undefined
  let droppedReferences = 0
  if (applyRewatch) {
    const { fancamId, photoId, note } = backup.rewatch
    rewatch = {
      fancamId: finalEntries.get(fancamId)?.kind === 'fancam' ? fancamId : '',
      photoId: finalEntries.get(photoId)?.kind === 'photo' ? photoId : '',
      note,
    }
    droppedReferences = Number(fancamId !== rewatch.fancamId) + Number(photoId !== rewatch.photoId)
    if (mode === 'migrate' && sameRewatch(local.rewatch ?? emptyRewatch, rewatch)) rewatch = undefined
  } else if (mode === 'migrate' && local.rewatch) {
    const { fancamId, photoId, note } = local.rewatch
    const fancamReplaced = updates.some(({ local, incoming }) => local.id === fancamId && local.kind === 'fancam' && incoming.kind === 'photo')
    const photoReplaced = updates.some(({ local, incoming }) => local.id === photoId && local.kind === 'photo' && incoming.kind === 'fancam')
    droppedReferences = Number(fancamReplaced) + Number(photoReplaced)
    if (droppedReferences) rewatch = { fancamId: fancamReplaced ? '' : fancamId, photoId: photoReplaced ? '' : photoId, note }
  }
  return {
    write: { entries, replace, rewatch, revision: local.revision } satisfies CollectionRestore,
    added: added.length,
    updated: updates.length,
    retained: changes.length - updates.length,
    removed: local.entries.length + added.length - finalEntries.size,
    rewatchChanged: Boolean(rewatch && !sameRewatch(local.rewatch ?? emptyRewatch, rewatch)),
    droppedReferences,
  }
}
