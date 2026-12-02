import { jiwooFocusStage, media, memberPhoto, memberPhotoSets, members, officialSite, type Member, type MemberPhotoSet } from './data'

export type MediaKind = 'fancam' | 'photo'
export type MemberId = Member['id']

export type MediaEntry = {
  id: string
  kind: MediaKind
  title: string
  member: MemberId | ''
  date: string
  url: string
  imageUrl: string
  note: string
  releaseId?: string
}

export function webUrl(value: string) {
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.toString() : ''
  } catch {
    return ''
  }
}

const photoOrder: Record<MemberPhotoSet['id'], number> = {
  official: 0,
  rude: 27,
  style: 35,
  chase: 43,
  focus: 51,
  lemon: 59,
}

const fancamCatalog: readonly MediaEntry[] = [
  { id: 'stage-group-focus', kind: 'fancam', title: 'FOCUS · Inkigayo 团体 FullCam', member: '', date: '2025-10-26', url: 'https://www.youtube.com/watch?v=R59CQOfvjNE', imageUrl: 'https://i.ytimg.com/vi/R59CQOfvjNE/hqdefault.jpg', note: 'SBSKPOP X INKIGAYO 4K 团体全场直拍', releaseId: 'focus' },
  { id: 'stage-group-chase', kind: 'fancam', title: 'The Chase · Inkigayo 团体 FullCam', member: '', date: '2025-03-02', url: 'https://www.youtube.com/watch?v=1bXZyz73Muk', imageUrl: 'https://i.ytimg.com/vi/1bXZyz73Muk/hqdefault.jpg', note: 'SBSKPOP X INKIGAYO 4K 团体全场直拍', releaseId: 'chase' },
  { id: 'stage-ye-on-lemon', kind: 'fancam', title: 'Lemon Tang · Show! Music Core', member: 'ye-on', date: '2026-06-27', url: 'https://www.youtube.com/watch?v=CsC_wiuChHQ', imageUrl: 'https://i.ytimg.com/vi/CsC_wiuChHQ/hqdefault.jpg', note: 'MBCkpop 官方直拍', releaseId: 'lemon' },
  { id: 'stage-ye-on-style', kind: 'fancam', title: 'STYLE · Show! Music Core', member: 'ye-on', date: '2025-06-28', url: 'https://www.youtube.com/watch?v=lcCC0wSTUqg', imageUrl: 'https://i.ytimg.com/vi/lcCC0wSTUqg/hqdefault.jpg', note: 'MBCkpop 官方直拍', releaseId: 'style' },
  { id: 'stage-ian-rude', kind: 'fancam', title: 'RUDE! · Show! Music Core', member: 'ian', date: '2026-02-28', url: 'https://www.youtube.com/watch?v=Q_GHWNcr2KM', imageUrl: 'https://i.ytimg.com/vi/Q_GHWNcr2KM/hqdefault.jpg', note: 'MBCkpop 官方直拍', releaseId: 'rude' },
  { id: 'stage-ian-focus', kind: 'fancam', title: 'FOCUS · Music Bank', member: 'ian', date: '2025-10-24', url: 'https://www.youtube.com/watch?v=aeEHoJdr9r0', imageUrl: 'https://i.ytimg.com/vi/aeEHoJdr9r0/hqdefault.jpg', note: 'KBS Kpop 官方直拍', releaseId: 'focus' },
  { id: 'stage-a-na-focus', kind: 'fancam', title: 'FOCUS · Inkigayo', member: 'a-na', date: '2025-11-04', url: 'https://www.youtube.com/watch?v=c4R1ekDYZ9U', imageUrl: 'https://i.ytimg.com/vi/c4R1ekDYZ9U/hqdefault.jpg', note: 'SBSKPOP ZOOM 4K 官方直拍', releaseId: 'focus' },
  { id: 'stage-a-na-chase', kind: 'fancam', title: 'The Chase · Music Bank', member: 'a-na', date: '2025-02-28', url: 'https://www.youtube.com/watch?v=-PBbcQgw0nA', imageUrl: 'https://i.ytimg.com/vi/-PBbcQgw0nA/hqdefault.jpg', note: 'KBS Kpop 官方 FaceCam', releaseId: 'chase' },
  { id: 'stage-juun-rude', kind: 'fancam', title: 'RUDE! · M COUNTDOWN', member: 'juun', date: '2026-02-26', url: 'https://www.youtube.com/watch?v=7setutijlLk', imageUrl: 'https://i.ytimg.com/vi/7setutijlLk/hqdefault.jpg', note: 'M2 4K 官方直拍', releaseId: 'rude' },
  { id: 'stage-juun-chase', kind: 'fancam', title: 'The Chase · Show! Music Core', member: 'juun', date: '2025-03-01', url: 'https://www.youtube.com/watch?v=9i0lx93VSBs', imageUrl: 'https://i.ytimg.com/vi/9i0lx93VSBs/hqdefault.jpg', note: 'MBCkpop 官方直拍', releaseId: 'chase' },
  { id: 'stage-stella-rude', kind: 'fancam', title: 'RUDE! · Show! Music Core', member: 'stella', date: '2026-03-07', url: 'https://www.youtube.com/watch?v=YZZ4RNym-IA', imageUrl: 'https://i.ytimg.com/vi/YZZ4RNym-IA/hqdefault.jpg', note: 'MBCkpop 官方直拍', releaseId: 'rude' },
  { id: 'stage-stella-style', kind: 'fancam', title: 'STYLE · Show! Music Core', member: 'stella', date: '2025-06-28', url: 'https://www.youtube.com/watch?v=apXayv-jWOI', imageUrl: 'https://i.ytimg.com/vi/apXayv-jWOI/hqdefault.jpg', note: 'MBCkpop 官方直拍', releaseId: 'style' },
  { id: 'stage-yuha-style', kind: 'fancam', title: 'STYLE · Music Bank', member: 'yuha', date: '2025-06-20', url: 'https://www.youtube.com/watch?v=ZPpMKCTUPGI', imageUrl: 'https://i.ytimg.com/vi/ZPpMKCTUPGI/hqdefault.jpg', note: 'KBS Kpop 官方直拍', releaseId: 'style' },
  { id: 'stage-yuha-chase', kind: 'fancam', title: 'The Chase · M COUNTDOWN', member: 'yuha', date: '2025-02-27', url: 'https://www.youtube.com/watch?v=m85G_EBkPOU', imageUrl: 'https://i.ytimg.com/vi/m85G_EBkPOU/hqdefault.jpg', note: 'M2 4K 官方直拍', releaseId: 'chase' },
  { id: 'stage-carmen-rude', kind: 'fancam', title: 'RUDE! · Music Bank', member: 'carmen', date: '2026-02-27', url: 'https://www.youtube.com/watch?v=S2JTWHITADU', imageUrl: 'https://i.ytimg.com/vi/S2JTWHITADU/hqdefault.jpg', note: 'KBS Kpop 官方直拍', releaseId: 'rude' },
  { id: 'stage-carmen-focus', kind: 'fancam', title: 'FOCUS · Music Bank', member: 'carmen', date: '2025-10-24', url: 'https://www.youtube.com/watch?v=68fnqaalOws', imageUrl: 'https://i.ytimg.com/vi/68fnqaalOws/hqdefault.jpg', note: 'KBS Kpop 官方直拍', releaseId: 'focus' },
  { id: 'stage-jiwoo-lemon', kind: 'fancam', title: 'Lemon Tang · M COUNTDOWN', member: 'jiwoo', date: '2026-06-25', url: 'https://www.youtube.com/watch?v=QVhE5Px5KsU', imageUrl: 'https://i.ytimg.com/vi/QVhE5Px5KsU/hqdefault.jpg', note: 'M2 4K 官方直拍', releaseId: 'lemon' },
  { id: 'stage-jiwoo-focus', kind: 'fancam', title: jiwooFocusStage.title, member: 'jiwoo', date: jiwooFocusStage.date, url: jiwooFocusStage.url, imageUrl: 'https://i.ytimg.com/vi/mp1QXUSjojc/hqdefault.jpg', note: jiwooFocusStage.source, releaseId: 'focus' },
  { id: 'stage-ye-on', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · M COUNTDOWN', member: 'ye-on', date: '2026-10-15', url: 'https://www.youtube.com/watch?v=0mAf_3Kae88', imageUrl: 'https://i.ytimg.com/vi/0mAf_3Kae88/hqdefault.jpg', note: 'M2 官方直拍', releaseId: 'iconic-kr' },
  { id: 'stage-ian', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · Show! Music Core', member: 'ian', date: '2026-10-17', url: 'https://www.youtube.com/watch?v=TvKBOA-MmRM', imageUrl: 'https://i.ytimg.com/vi/TvKBOA-MmRM/hqdefault.jpg', note: 'MBCkpop 官方直拍', releaseId: 'iconic-kr' },
  { id: 'stage-a-na', kind: 'fancam', title: 'Lemon Tang · Inkigayo', member: 'a-na', date: '2026-06-28', url: 'https://www.youtube.com/watch?v=O-BrKeAdffc', imageUrl: 'https://i.ytimg.com/vi/O-BrKeAdffc/hqdefault.jpg', note: 'SBSKPOP ZOOM 官方 FaceCam', releaseId: 'lemon' },
  { id: 'stage-juun', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · Music Bank', member: 'juun', date: '2026-10-19', url: 'https://www.youtube.com/watch?v=Rja-3sH2b68', imageUrl: 'https://i.ytimg.com/vi/Rja-3sH2b68/hqdefault.jpg', note: 'KBS Kpop 官方直拍', releaseId: 'iconic-kr' },
  { id: 'stage-stella', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · M COUNTDOWN', member: 'stella', date: '2026-10-16', url: 'https://www.youtube.com/watch?v=13cfG2OY35A', imageUrl: 'https://i.ytimg.com/vi/13cfG2OY35A/hqdefault.jpg', note: 'M2 입덕직캠 官方直拍', releaseId: 'iconic-kr' },
  { id: 'stage-yuha', kind: 'fancam', title: 'ICONIC HEART (Korean Ver.) · M COUNTDOWN', member: 'yuha', date: '2026-10-15', url: 'https://www.youtube.com/watch?v=SwEqf6rlnQg', imageUrl: 'https://i.ytimg.com/vi/SwEqf6rlnQg/hqdefault.jpg', note: 'M2 官方直拍', releaseId: 'iconic-kr' },
  { id: 'stage-carmen', kind: 'fancam', title: 'STYLE · M COUNTDOWN', member: 'carmen', date: '2025-06-19', url: 'https://www.youtube.com/watch?v=cMHgMRrCiDo', imageUrl: media('fancam-carmen'), note: 'M2 官方直拍', releaseId: 'style' },
  { id: 'stage-jiwoo', kind: 'fancam', title: 'The Chase · Music Bank', member: 'jiwoo', date: '2025-02-28', url: 'https://www.youtube.com/watch?v=jgdK5_5PYcs', imageUrl: media('fancam-jiwoo'), note: 'KBS Kpop 官方直拍', releaseId: 'chase' },
]

const memberPhotoCatalog: readonly (MediaEntry & { order: number })[] = memberPhotoSets.flatMap((set) =>
  members.map((member, index) => ({
    id: set.id === 'official' ? `portrait-${member.id}` : `photo-${set.id}-${member.id}`,
    kind: 'photo' as const,
    title: `${member.name} · ${set.label} ${set.id === 'official' ? '官网肖像' : '概念照'}`,
    member: member.id,
    date: '',
    url: set.source,
    imageUrl: memberPhoto(member.id, set.id),
    note: set.subtitle,
    releaseId: set.id === 'official' ? 'iconic' : set.id,
    order: photoOrder[set.id] === 0 ? 0 : photoOrder[set.id] + index,
  })),
)

const groupPhotoCatalog: readonly (MediaEntry & { order: number })[] = [
  { id: 'photo-rude', kind: 'photo', title: 'RUDE! · 团体概念照', member: '', date: '', url: memberPhotoSets.find((set) => set.id === 'rude')!.source, imageUrl: media('rude-group'), note: 'RUDE! 团体概念照（蓝色棚拍造型）', releaseId: 'rude', order: 3 },
  { id: 'photo-iconic', kind: 'photo', title: 'Hearts2Hearts · 团体宣传照', member: '', date: '', url: officialSite, imageUrl: media('group'), note: '日本官方网站团体照片', releaseId: 'iconic', order: 2 },
  { id: 'photo-debut', kind: 'photo', title: 'The Chase · 团体宣传照', member: '', date: '', url: 'https://girlgroupstan.com/hearts2hearts-the-chase-mv/', imageUrl: media('debut-group'), note: '出道时期宣传照片', releaseId: 'chase', order: 1 },
]

const photoCatalog: readonly MediaEntry[] = [...memberPhotoCatalog, ...groupPhotoCatalog]
  .sort((first, second) => second.order - first.order)
  .map(({ order: _order, ...entry }) => entry)

export const mediaCatalog: readonly MediaEntry[] = [...fancamCatalog, ...photoCatalog]

export function getMediaByKind(kind: MediaKind) {
  return mediaCatalog.filter((entry) => entry.kind === kind)
}

export function getMemberMedia(member: MemberId) {
  return mediaCatalog.filter((entry) => entry.member === member)
}

export function getReleaseMedia(releaseId: string) {
  return mediaCatalog.filter((entry) => entry.releaseId === releaseId)
}
