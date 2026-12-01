import { media, memberPhoto, memberPhotoSets, members, officialSite, type Member } from './data'

export type CollectionKind = 'fancam' | 'photo'
export type MemberId = Member['id']

export type Entry = {
  id: string
  kind: CollectionKind
  title: string
  member: MemberId | ''
  date: string
  url: string
  imageUrl: string
  imageFile?: Blob
  note: string
  favorite: boolean
  pinned?: boolean
  releaseId?: string
  createdAt: number
}

export type Rewatch = { fancamId: string; photoId: string; note: string }
export const emptyRewatch: Rewatch = { fancamId: '', photoId: '', note: '' }
export const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
export const maxImageBytes = 12 * 1024 * 1024
const photoOrder = { official: 0, rude: 27, style: 35, chase: 43, focus: 51, lemon: 59 } as const

const starterEntries: Entry[] = [
  { id: 'stage-jiwoo', kind: 'fancam', title: 'The Chase · Music Bank', member: 'jiwoo', date: '2025-02-28', url: 'https://www.youtube.com/watch?v=jgdK5_5PYcs', imageUrl: media('fancam-jiwoo'), note: 'KBS Kpop 官方直拍', favorite: false, createdAt: 1 },
  { id: 'stage-jiwoo-focus', kind: 'fancam', title: 'FOCUS · M COUNTDOWN', member: 'jiwoo', date: '2025-10-23', url: 'https://www.youtube.com/watch?v=mp1QXUSjojc', imageUrl: 'https://i.ytimg.com/vi/mp1QXUSjojc/hqdefault.jpg', note: 'M2 4K 官方直拍', favorite: false, createdAt: 9 },
  { id: 'stage-jiwoo-lemon', kind: 'fancam', title: 'Lemon Tang · M COUNTDOWN', member: 'jiwoo', date: '2026-06-25', url: 'https://www.youtube.com/watch?v=QVhE5Px5KsU', imageUrl: 'https://i.ytimg.com/vi/QVhE5Px5KsU/hqdefault.jpg', note: 'M2 4K 官方直拍', favorite: false, createdAt: 10 },
  { id: 'stage-carmen', kind: 'fancam', title: 'STYLE · M COUNTDOWN', member: 'carmen', date: '2025-06-19', url: 'https://www.youtube.com/watch?v=cMHgMRrCiDo', imageUrl: media('fancam-carmen'), note: 'M2 官方直拍', favorite: false, createdAt: 2 },
  { id: 'stage-carmen-focus', kind: 'fancam', title: 'FOCUS · Music Bank', member: 'carmen', date: '2025-10-24', url: 'https://www.youtube.com/watch?v=68fnqaalOws', imageUrl: 'https://i.ytimg.com/vi/68fnqaalOws/hqdefault.jpg', note: 'KBS Kpop 官方直拍', favorite: false, createdAt: 11 },
  { id: 'stage-carmen-rude', kind: 'fancam', title: 'RUDE! · Music Bank', member: 'carmen', date: '2026-02-27', url: 'https://www.youtube.com/watch?v=S2JTWHITADU', imageUrl: 'https://i.ytimg.com/vi/S2JTWHITADU/hqdefault.jpg', note: 'KBS Kpop 官方直拍', favorite: false, createdAt: 12 },
  { id: 'stage-yuha-chase', kind: 'fancam', title: 'The Chase · M COUNTDOWN', member: 'yuha', date: '2025-02-27', url: 'https://www.youtube.com/watch?v=m85G_EBkPOU', imageUrl: 'https://i.ytimg.com/vi/m85G_EBkPOU/hqdefault.jpg', note: 'M2 4K 官方直拍', favorite: false, createdAt: 13 },
  { id: 'stage-yuha-style', kind: 'fancam', title: 'STYLE · Music Bank', member: 'yuha', date: '2025-06-20', url: 'https://www.youtube.com/watch?v=ZPpMKCTUPGI', imageUrl: 'https://i.ytimg.com/vi/ZPpMKCTUPGI/hqdefault.jpg', note: 'KBS Kpop 官方直拍', favorite: false, createdAt: 14 },
  { id: 'stage-yuha', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · M COUNTDOWN', member: 'yuha', date: '2026-10-15', url: 'https://www.youtube.com/watch?v=SwEqf6rlnQg', imageUrl: 'https://i.ytimg.com/vi/SwEqf6rlnQg/hqdefault.jpg', note: 'M2 官方直拍', favorite: false, createdAt: 3 },
  { id: 'stage-stella-style', kind: 'fancam', title: 'STYLE · Show! Music Core', member: 'stella', date: '2025-06-28', url: 'https://www.youtube.com/watch?v=apXayv-jWOI', imageUrl: 'https://i.ytimg.com/vi/apXayv-jWOI/hqdefault.jpg', note: 'MBCkpop 官方直拍', favorite: false, createdAt: 15 },
  { id: 'stage-stella-rude', kind: 'fancam', title: 'RUDE! · Show! Music Core', member: 'stella', date: '2026-03-07', url: 'https://www.youtube.com/watch?v=YZZ4RNym-IA', imageUrl: 'https://i.ytimg.com/vi/YZZ4RNym-IA/hqdefault.jpg', note: 'MBCkpop 官方直拍', favorite: false, createdAt: 16 },
  { id: 'stage-stella', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · M COUNTDOWN', member: 'stella', date: '2026-10-16', url: 'https://www.youtube.com/watch?v=13cfG2OY35A', imageUrl: 'https://i.ytimg.com/vi/13cfG2OY35A/hqdefault.jpg', note: 'M2 입덕직캠 官方直拍', favorite: false, createdAt: 4 },
  { id: 'stage-juun-chase', kind: 'fancam', title: 'The Chase · Show! Music Core', member: 'juun', date: '2025-03-01', url: 'https://www.youtube.com/watch?v=9i0lx93VSBs', imageUrl: 'https://i.ytimg.com/vi/9i0lx93VSBs/hqdefault.jpg', note: 'MBCkpop 官方直拍', favorite: false, createdAt: 17 },
  { id: 'stage-juun-rude', kind: 'fancam', title: 'RUDE! · M COUNTDOWN', member: 'juun', date: '2026-02-26', url: 'https://www.youtube.com/watch?v=7setutijlLk', imageUrl: 'https://i.ytimg.com/vi/7setutijlLk/hqdefault.jpg', note: 'M2 4K 官方直拍', favorite: false, createdAt: 18 },
  { id: 'stage-juun', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · Music Bank', member: 'juun', date: '2026-10-19', url: 'https://www.youtube.com/watch?v=Rja-3sH2b68', imageUrl: 'https://i.ytimg.com/vi/Rja-3sH2b68/hqdefault.jpg', note: 'KBS Kpop 官方直拍', favorite: false, createdAt: 5 },
  { id: 'stage-a-na-chase', kind: 'fancam', title: 'The Chase · Music Bank', member: 'a-na', date: '2025-02-28', url: 'https://www.youtube.com/watch?v=-PBbcQgw0nA', imageUrl: 'https://i.ytimg.com/vi/-PBbcQgw0nA/hqdefault.jpg', note: 'KBS Kpop 官方 FaceCam', favorite: false, createdAt: 19 },
  { id: 'stage-a-na-focus', kind: 'fancam', title: 'FOCUS · Inkigayo', member: 'a-na', date: '2025-11-04', url: 'https://www.youtube.com/watch?v=c4R1ekDYZ9U', imageUrl: 'https://i.ytimg.com/vi/c4R1ekDYZ9U/hqdefault.jpg', note: 'SBSKPOP ZOOM 4K 官方直拍', favorite: false, createdAt: 20 },
  { id: 'stage-a-na', kind: 'fancam', title: 'Lemon Tang · Inkigayo', member: 'a-na', date: '2026-06-28', url: 'https://www.youtube.com/watch?v=O-BrKeAdffc', imageUrl: 'https://i.ytimg.com/vi/O-BrKeAdffc/hqdefault.jpg', note: 'SBSKPOP ZOOM 官方 FaceCam', favorite: false, createdAt: 6 },
  { id: 'stage-ian-focus', kind: 'fancam', title: 'FOCUS · Music Bank', member: 'ian', date: '2025-10-24', url: 'https://www.youtube.com/watch?v=aeEHoJdr9r0', imageUrl: 'https://i.ytimg.com/vi/aeEHoJdr9r0/hqdefault.jpg', note: 'KBS Kpop 官方直拍', favorite: false, createdAt: 21 },
  { id: 'stage-ian-rude', kind: 'fancam', title: 'RUDE! · Show! Music Core', member: 'ian', date: '2026-02-28', url: 'https://www.youtube.com/watch?v=Q_GHWNcr2KM', imageUrl: 'https://i.ytimg.com/vi/Q_GHWNcr2KM/hqdefault.jpg', note: 'MBCkpop 官方直拍', favorite: false, createdAt: 22 },
  { id: 'stage-ian', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · Show! Music Core', member: 'ian', date: '2026-10-17', url: 'https://www.youtube.com/watch?v=TvKBOA-MmRM', imageUrl: 'https://i.ytimg.com/vi/TvKBOA-MmRM/hqdefault.jpg', note: 'MBCkpop 官方直拍', favorite: false, createdAt: 7 },
  { id: 'stage-ye-on-style', kind: 'fancam', title: 'STYLE · Show! Music Core', member: 'ye-on', date: '2025-06-28', url: 'https://www.youtube.com/watch?v=lcCC0wSTUqg', imageUrl: 'https://i.ytimg.com/vi/lcCC0wSTUqg/hqdefault.jpg', note: 'MBCkpop 官方直拍', favorite: false, createdAt: 23 },
  { id: 'stage-ye-on-lemon', kind: 'fancam', title: 'Lemon Tang · Show! Music Core', member: 'ye-on', date: '2026-06-27', url: 'https://www.youtube.com/watch?v=CsC_wiuChHQ', imageUrl: 'https://i.ytimg.com/vi/CsC_wiuChHQ/hqdefault.jpg', note: 'MBCkpop 官方直拍', favorite: false, createdAt: 24 },
  { id: 'stage-ye-on', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · M COUNTDOWN', member: 'ye-on', date: '2026-10-15', url: 'https://www.youtube.com/watch?v=0mAf_3Kae88', imageUrl: 'https://i.ytimg.com/vi/0mAf_3Kae88/hqdefault.jpg', note: 'M2 官方直拍', favorite: false, createdAt: 8 },
  { id: 'stage-group-chase', kind: 'fancam', title: 'The Chase · Inkigayo 团体 FullCam', member: '', date: '2025-03-02', url: 'https://www.youtube.com/watch?v=1bXZyz73Muk', imageUrl: 'https://i.ytimg.com/vi/1bXZyz73Muk/hqdefault.jpg', note: 'SBSKPOP X INKIGAYO 4K 团体全场直拍', favorite: false, createdAt: 25 },
  { id: 'stage-group-focus', kind: 'fancam', title: 'FOCUS · Inkigayo 团体 FullCam', member: '', date: '2025-10-26', url: 'https://www.youtube.com/watch?v=R59CQOfvjNE', imageUrl: 'https://i.ytimg.com/vi/R59CQOfvjNE/hqdefault.jpg', note: 'SBSKPOP X INKIGAYO 4K 团体全场直拍', favorite: false, createdAt: 26 },
  { id: 'photo-debut', kind: 'photo', title: 'The Chase · 团体宣传照', member: '', date: '', url: 'https://girlgroupstan.com/hearts2hearts-the-chase-mv/', imageUrl: media('debut-group'), note: '出道时期宣传照片', favorite: false, createdAt: 1 },
  { id: 'photo-iconic', kind: 'photo', title: 'Hearts2Hearts · 团体宣传照', member: '', date: '', url: officialSite, imageUrl: media('group'), note: '日本官方网站团体照片', favorite: false, createdAt: 2 },
  { id: 'photo-rude', kind: 'photo', title: 'RUDE! · 团体概念照', member: '', date: '', url: memberPhotoSets.find((set) => set.id === 'rude')!.source, imageUrl: media('rude-group'), note: 'RUDE! 团体概念照（蓝色棚拍造型）', favorite: false, createdAt: 3 },
  ...memberPhotoSets.flatMap((set) => members.map((member, index): Entry => ({
    id: set.id === 'official' ? `portrait-${member.id}` : `photo-${set.id}-${member.id}`,
    kind: 'photo',
    title: `${member.name} · ${set.label} ${set.id === 'official' ? '官网肖像' : '概念照'}`,
    member: member.id,
    date: '',
    url: set.source,
    imageUrl: memberPhoto(member.id, set.id),
    note: set.subtitle,
    favorite: false,
    releaseId: set.id === 'official' ? 'iconic' : set.id,
    createdAt: photoOrder[set.id] === 0 ? 0 : photoOrder[set.id] + index,
  }))),
]

const starterReleases: Record<string, string> = {
  'stage-jiwoo': 'chase',
  'stage-jiwoo-focus': 'focus',
  'stage-jiwoo-lemon': 'lemon',
  'stage-carmen': 'style',
  'stage-carmen-focus': 'focus',
  'stage-carmen-rude': 'rude',
  'stage-yuha-chase': 'chase',
  'stage-yuha-style': 'style',
  'stage-yuha': 'iconic-kr',
  'stage-stella-style': 'style',
  'stage-stella-rude': 'rude',
  'stage-stella': 'iconic-kr',
  'stage-juun-chase': 'chase',
  'stage-juun-rude': 'rude',
  'stage-juun': 'iconic-kr',
  'stage-a-na-chase': 'chase',
  'stage-a-na-focus': 'focus',
  'stage-a-na': 'lemon',
  'stage-ian-focus': 'focus',
  'stage-ian-rude': 'rude',
  'stage-ian': 'iconic-kr',
  'stage-ye-on-style': 'style',
  'stage-ye-on-lemon': 'lemon',
  'stage-ye-on': 'iconic-kr',
  'stage-group-chase': 'chase',
  'stage-group-focus': 'focus',
  'photo-debut': 'chase',
  'photo-iconic': 'iconic',
  'photo-rude': 'rude',
}
const v3StarterIds = new Set(['stage-yuha', 'stage-stella', 'stage-juun', 'stage-a-na', 'stage-ian', 'stage-ye-on'])
const v4StarterIds = new Set([
  'stage-jiwoo-focus', 'stage-jiwoo-lemon',
  'stage-carmen-focus', 'stage-carmen-rude',
  'stage-yuha-chase', 'stage-yuha-style',
  'stage-stella-style', 'stage-stella-rude',
  'stage-juun-chase', 'stage-juun-rude',
  'stage-a-na-chase', 'stage-a-na-focus',
  'stage-ian-focus', 'stage-ian-rude',
  'stage-ye-on-style', 'stage-ye-on-lemon',
  'stage-group-chase', 'stage-group-focus',
])
const v5StarterIds = new Set(['photo-rude', ...members.map((member) => `photo-rude-${member.id}`)])
const v6StarterIds = new Set(members.map((member) => `photo-style-${member.id}`))
const v7StarterIds = new Set([
  ...members.map((member) => `photo-chase-${member.id}`),
  ...members.map((member) => `photo-focus-${member.id}`),
  ...members.map((member) => `photo-lemon-${member.id}`),
])
for (const entry of starterEntries) entry.releaseId ??= starterReleases[entry.id]
export const bundledCollectionImages = new Set(starterEntries.map((entry) => entry.imageUrl))

const starterById = new Map(starterEntries.map((entry) => [entry.id, entry]))
const oldPhotoDates: Record<string, string> = {
  iconic: '2026-08-12',
  rude: '2026-02-20',
  style: '2025-06-18',
  chase: '2025-02-24',
  focus: '2025-10-20',
  lemon: '2026-06-22',
}
const oldStageDates: Record<string, string> = {
  'stage-a-na': '2026-06-30',
  'stage-group-chase': '2025-03-01',
  'stage-stella-style': '2025-06-30',
  'stage-ye-on-style': '2025-06-30',
  'stage-ian': '2026-10-19',
}
const oldImagePaths = new Map(members.map(({ id }) => [media(`lemon-${id}`), memberPhoto(id, 'lemon')]))

export function migrateLegacyEntry(entry: Entry): Entry {
  const imageUrl = oldImagePaths.get(entry.imageUrl) ?? entry.imageUrl
  const seed = starterById.get(entry.id)
  const oldDate = entry.kind === 'fancam' ? oldStageDates[entry.id] :
    seed && (seed.member || seed.id === 'photo-rude') ? oldPhotoDates[seed.releaseId ?? ''] : undefined
  const matchesDefault = seed?.kind === entry.kind && seed.title === entry.title && seed.member === entry.member &&
    webUrl(seed.url) === webUrl(entry.url) && seed.imageUrl === imageUrl && !entry.imageFile
  const date = matchesDefault && entry.date === oldDate ? seed.date : entry.date
  return imageUrl === entry.imageUrl && date === entry.date ? entry : { ...entry, imageUrl, date }
}

let connection: Promise<IDBDatabase> | undefined

function openCollection() {
  connection ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('hearts2hearts-archive', 9)
    request.onupgradeneeded = (event) => {
      if (!request.result.objectStoreNames.contains('preferences')) {
        request.result.createObjectStore('preferences')
      }
      if (event.oldVersion === 0) {
        const store = request.result.createObjectStore('entries', { keyPath: 'id' })
        for (const entry of starterEntries) store.add(entry)
        return
      }
      const store = request.transaction!.objectStore('entries')
      const existing = store.getAll()
      existing.onsuccess = () => {
        const entries = existing.result as Entry[]
        const existingIds = new Set(entries.map(({ id }) => id))
        for (const seed of starterEntries) {
          if (!existingIds.has(seed.id) && (
            (event.oldVersion < 3 && v3StarterIds.has(seed.id)) ||
            (event.oldVersion < 4 && v4StarterIds.has(seed.id)) ||
            (event.oldVersion < 5 && v5StarterIds.has(seed.id)) ||
            (event.oldVersion < 6 && v6StarterIds.has(seed.id)) ||
            (event.oldVersion < 7 && v7StarterIds.has(seed.id))
          )) {
            store.add(seed)
          }
        }
        for (const entry of entries) {
          const seed = starterById.get(entry.id)
          let updated = entry
          if (event.oldVersion < 8 && seed?.id.startsWith('photo-focus-') && entry.imageUrl === seed.imageUrl) {
            updated = { ...entry, url: seed.url }
          }
          updated = migrateLegacyEntry(updated)
          if (event.oldVersion < 8 && seed && updated.url === seed.url && updated.imageUrl === seed.imageUrl && !updated.releaseId) {
            updated = { ...updated, releaseId: seed.releaseId, title: seed.title, date: updated.date || seed.date, note: updated.note || seed.note }
          }
          if (updated !== entry) store.put(updated)
        }
      }
    }
    request.onblocked = () => reject(new Error('请关闭旧版本的网站标签页后重试。'))
    request.onsuccess = () => {
      const db = request.result
      db.onversionchange = () => { db.close(); connection = undefined }
      resolve(db)
    }
    request.onerror = () => reject(request.error)
  }).catch((error) => { connection = undefined; throw error })
  return connection
}

export async function readEntries(): Promise<Entry[]> {
  const db = await openCollection()
  return new Promise((resolve, reject) => {
    const request = db.transaction('entries').objectStore('entries').getAll()
    request.onsuccess = () => resolve((request.result as Entry[]).sort((first, second) => second.createdAt - first.createdAt))
    request.onerror = () => reject(request.error)
  })
}

export async function changeEntry(change: Entry | string, scope: 'entry' | 'favorite' | 'pinned' = 'entry') {
  const db = await openCollection()
  return new Promise<Entry | undefined>((resolve, reject) => {
    const transaction = db.transaction('entries', 'readwrite')
    const store = transaction.objectStore('entries')
    let result: Entry | undefined
    if (typeof change === 'string') {
      store.delete(change)
    } else {
      const previous = store.get(change.id)
      previous.onsuccess = () => {
        const saved = previous.result as Entry | undefined
        if (scope === 'entry') {
          result = saved ? { ...change, favorite: saved.favorite, pinned: saved.pinned } : change
        } else if (saved) {
          result = { ...saved, [scope]: !saved[scope] }
        }
        if (result) store.put(result)
      }
    }
    transaction.oncomplete = () => resolve(result)
    transaction.onabort = () => reject(transaction.error)
  })
}

export async function readRewatch(): Promise<Rewatch> {
  const db = await openCollection()
  return new Promise((resolve, reject) => {
    const request = db.transaction('preferences').objectStore('preferences').get('rewatch')
    request.onsuccess = () => resolve(request.result ?? emptyRewatch)
    request.onerror = () => reject(request.error)
  })
}

export async function saveRewatch(rewatch: Rewatch) {
  const db = await openCollection()
  return new Promise<void>((resolve, reject) => {
    const transaction = db.transaction('preferences', 'readwrite')
    transaction.objectStore('preferences').put(rewatch, 'rewatch')
    transaction.oncomplete = () => resolve()
    transaction.onabort = () => reject(transaction.error)
  })
}

export async function restoreCollection(entries: Entry[], rewatch: Rewatch, mode: 'merge' | 'replace') {
  const db = await openCollection()
  return new Promise<number>((resolve, reject) => {
    const transaction = db.transaction(['entries', 'preferences'], 'readwrite')
    const store = transaction.objectStore('entries')
    let added = 0
    if (mode === 'replace') {
      store.clear()
      for (const entry of entries) store.put(entry)
      added = entries.length
      transaction.objectStore('preferences').put(rewatch, 'rewatch')
    } else {
      const request = store.getAllKeys()
      request.onsuccess = () => {
        const existing = new Set(request.result)
        for (const entry of entries) {
          if (!existing.has(entry.id)) {
            store.add(entry)
            added++
          }
        }
      }
      const preferences = transaction.objectStore('preferences')
      const saved = preferences.get('rewatch')
      saved.onsuccess = () => {
        if (saved.result === undefined) preferences.put(rewatch, 'rewatch')
      }
    }
    transaction.oncomplete = () => resolve(added)
    transaction.onabort = () => reject(transaction.error)
  })
}

export function webUrl(value: string): string {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : ''
  } catch {
    return ''
  }
}
