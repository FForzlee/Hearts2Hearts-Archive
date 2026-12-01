import { bundledCollectionImages, emptyRewatch, imageTypes, maxImageBytes, migrateLegacyEntry, readEntries, readRewatch, webUrl, type Entry, type Rewatch } from './collection'
import { members, releases } from './data'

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
  const [entries, rewatch] = await Promise.all([readEntries(), readRewatch()])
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
  const imageUrl = string(raw.imageUrl, 16384)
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
