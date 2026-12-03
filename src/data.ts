import { additionalMilestones } from './milestones'

export const profileSource = 'https://hearts2heartsofficial.jp/profile/'
export const officialSite = 'https://hearts2heartsofficial.jp/'
export const calendarUrl = 'https://h2hcalendar.com/'
export const officialYouTube = 'https://www.youtube.com/@hearts2hearts.official'
export const groupSource = 'https://cdn2.smentertainment.com/wp-content/uploads/2025/05/1Q25_ScriptENG_CEO-Message_250507_vF-1.pdf#page=2'
export const debutDate = '2025-02-24'
type Source = { label: string; url: string }

export const groupProfile = {
  fandomName: 'S2U（하츄）',
  fandomMeaning: '「S2」宛如 Hearts2Hearts 中心的爱心符号，加上「U（You）」代表粉丝永远位于组合中心、与成员彼此相伴。',
  fandomSource: 'https://weverse.io/hearts2hearts/notice/25307?hl=zh-cn',
  fanlight: 'Hearts2Hearts OFFICIAL FANLIGHT 于 2026 年 1 月 20 日开启全球线上预售。',
  fanlightGlobalSource: 'https://shop.weverse.io/en/shop/USD/artists/213/notices/12214',
  miniFanlightGlobalSource: 'https://shop.weverse.io/en/shop/USD/artists/213/notices/14036',
  fanlightJapanSource: 'https://hearts2heartsofficial.jp/news/20261102/',
  fanclubSource: 'https://hearts2heartsofficial.jp/news/2026081202/',
} as const

export const officialLinks = [
  { label: '日本官方网站', url: 'https://hearts2heartsofficial.jp/', tag: 'Official' },
  { label: 'YouTube 官方频道', url: 'https://www.youtube.com/@hearts2hearts.official', tag: 'Video' },
  { label: 'Weverse 官方社区', url: 'https://weverse.io/hearts2hearts/', tag: 'Community' },
  { label: 'S2U JAPAN FC', url: 'https://s2u-japan.smtown-fc.jp/', tag: 'Fanclub' },
  { label: 'Instagram', url: 'https://www.instagram.com/hearts2hearts/', tag: 'SNS' },
  { label: 'X (Korea)', url: 'https://x.com/Hearts2Hearts', tag: 'SNS' },
  { label: 'X (Japan)', url: 'https://x.com/Hearts2HeartsJP', tag: 'SNS' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@hearts2hearts', tag: 'SNS' },
  { label: 'Spotify', url: 'https://open.spotify.com/artist/1ZLU77nRzQIaP23mVSYpCQ', tag: 'Music' },
  { label: 'Apple Music', url: 'https://music.apple.com/us/artist/hearts2hearts/1793698498', tag: 'Music' },
  { label: '微博 (Weibo)', url: 'https://weibo.com/u/7971304015', tag: 'SNS' },
] as const

export type Member = {
  id: 'jiwoo' | 'carmen' | 'yuha' | 'stella' | 'juun' | 'a-na' | 'ian' | 'ye-on'
  number: string
  name: string
  korean: string
  japanese: string
  birth: string
  role: string
  roleSource?: Source
  origin: {
    birthplace?: string
    hometown?: string
    grewUpIn?: string
    sources: readonly Source[]
  }
}

export const members: readonly Member[] = [
  {
    id: 'jiwoo', number: '01', name: 'JIWOO', korean: '지우', japanese: 'ジウ', birth: '2006-09-07',
    role: '队长、领舞、副 Rapper、门面',
    roleSource: { label: 'JIWOO 的自我介绍', url: 'https://weverse.io/hearts2hearts/artist/2-155712674' },
    origin: {
      hometown: '韩国首尔特别市江东区',
      sources: [{ label: 'dbkpop 成员资料', url: 'https://dbkpop.com/idol/jiwoo-hearts2hearts/' }],
    },
  },
  {
    id: 'carmen', number: '02', name: 'CARMEN', korean: '카르멘', japanese: 'カルメン', birth: '2006-03-28',
    role: '主唱',
    origin: {
      birthplace: '印度尼西亚巴厘省登巴萨',
      sources: [
        { label: 'detik 出生地报道', url: 'https://www.detik.com/pop/foto/d-8419441/happy-birthday-carmen-hearts2hearts' },
        { label: 'MUSINSA 家乡访谈', url: 'https://www.musinsa.com/content/1342425781245669486' },
      ],
    },
  },
  {
    id: 'yuha', number: '03', name: 'YUHA', korean: '유하', japanese: 'ユハ', birth: '2007-04-12',
    role: '主唱、领舞',
    origin: {
      hometown: '韩国江原特别自治道原州市',
      sources: [{ label: '《江原道民日报》报道', url: 'https://v.daum.net/v/UtFNXuzTTV' }],
    },
  },
  {
    id: 'stella', number: '04', name: 'STELLA', korean: '스텔라', japanese: 'ステラ', birth: '2007-06-18',
    role: '领唱',
    origin: {
      birthplace: '韩国蔚山广域市',
      grewUpIn: '加拿大不列颠哥伦比亚省温哥华',
      sources: [
        { label: '媒体出身资料', url: 'https://v.daum.net/v/4kzXbWaeE9' },
        { label: 'MUSINSA 成长经历访谈', url: 'https://www.musinsa.com/content/1342425781245669486' },
      ],
    },
  },
  {
    id: 'juun', number: '05', name: 'JUUN', korean: '주은', japanese: 'ジューン', birth: '2008-12-03',
    role: '主舞、主 Rapper',
    origin: {
      birthplace: '韩国京畿道高阳市',
      grewUpIn: '韩国京畿道利川市',
      sources: [{ label: '公开成员档案', url: 'https://namu.moe/w/%EC%A3%BC%EC%9D%80%28Hearts2Hearts%29' }],
    },
  },
  {
    id: 'a-na', number: '06', name: 'A-NA', korean: '에이나', japanese: 'エイナ', birth: '2008-12-20',
    role: '门面、领 Rapper、副唱',
    origin: {
      birthplace: '韩国首尔特别市',
      grewUpIn: '韩国京畿道龙仁市',
      sources: [{ label: '公开成员档案', url: 'https://www.namu.moe/w/%EC%97%90%EC%9D%B4%EB%82%98?from=%EC%97%90%EC%9D%B4%EB%82%98%28Hearts2Hearts%29' }],
    },
  },
  {
    id: 'ian', number: '07', name: 'IAN', korean: '이안', japanese: 'イアン', birth: '2009-10-09',
    role: '中心位、舞蹈担当、门面',
    origin: {
      hometown: '韩国首尔特别市钟路区',
      sources: [{ label: 'UtaTen 成员资料', url: 'https://utaten.com/specialArticle/index/9164' }],
    },
  },
  {
    id: 'ye-on', number: '08', name: 'YE-ON', korean: '예온', japanese: 'イェオン', birth: '2010-04-19',
    role: '领唱、忙内',
    origin: {
      hometown: '韩国庆尚南道梁山市',
      sources: [{ label: 'YE-ON 的家乡自述', url: 'https://www.youtube.com/watch?v=KZrHmuRBe8w' }],
    },
  },
] as const

export const positionLines = [
  { label: '主唱线', members: ['carmen', 'yuha', 'stella', 'ye-on'] },
  { label: '舞蹈线', members: ['juun', 'jiwoo', 'ian', 'yuha'] },
  { label: 'Rap 线', members: ['juun', 'a-na', 'jiwoo'] },
  { label: '门面线', members: ['ian', 'a-na', 'jiwoo'] },
  { label: '中心位', members: ['ian'] },
  { label: '队长', members: ['jiwoo'] },
] as const satisfies readonly { label: string; members: readonly Member['id'][] }[]

export type MemberId = Member['id']
export const media = (name: string) => `/media/${name}.jpg`
export const displayDate = (date: string) => date.replaceAll('-', '.')

export function resolveMediaUrl(src: string) {
  return src.startsWith('/media/') ? import.meta.env.BASE_URL + src.slice(1) : src
}

export type MemberPhotoSet = {
  id: 'official' | 'chase' | 'style' | 'focus' | 'rude' | 'lemon'
  label: string
  subtitle: string
  source: string
  prefix?: string
}

export const memberPhotoSets: readonly MemberPhotoSet[] = [
  { id: 'chase', label: 'The Chase', subtitle: 'The Chase 概念照', source: 'https://kpopping.com/kpics/hearts2hearts-the-1st-single-the-chase-concept-photos', prefix: 'chase-' },
  { id: 'style', label: 'STYLE', subtitle: 'STYLE 概念照', source: 'https://kpopping.com/kpics/hearts2hearts-2nd-single-album-style-concept-photos', prefix: 'style-' },
  { id: 'focus', label: 'FOCUS', subtitle: 'FOCUS MV 预告照', source: 'https://kpopping.com/kpics/hearts2hearts-1st-mini-album-focus-mv-teaser-photos', prefix: 'focus-' },
  { id: 'rude', label: 'RUDE!', subtitle: 'RUDE! 概念照', source: 'https://kpopping.com/kpics/hearts2hearts-digital-single-rude-concept-photos', prefix: 'rude-' },
  { id: 'lemon', label: 'Lemon Tang', subtitle: 'Lemon Tang 概念照（Lemon Sun）', source: 'https://kpopping.com/kpics/hearts2hearts-lemon-tang-concept-photos', prefix: 'lemon-' },
  { id: 'official', label: 'ICONIC HEART', subtitle: 'ICONIC HEART 时期日本官网肖像', source: profileSource },
] as const

export function memberPhoto(memberId: MemberId, setId: MemberPhotoSet['id'] = 'official') {
  const set = memberPhotoSets.find((item) => item.id === setId)
  return setId === 'lemon' ? `/media/lemon-${memberId}.png` : media(`${set?.prefix ?? ''}${memberId}`)
}

export function memberPhotoVariant(memberId: MemberId, setId: MemberPhotoSet['id'] = 'official', variant: 'card' | 'detail' = 'card') {
  const set = memberPhotoSets.find((item) => item.id === setId)
  const width = variant === 'card' ? '720' : '1200'
  return `/media/members/${width}/${set?.prefix ?? ''}${memberId}.webp`
}

export const mediaThumbnail = (name: string) => `/media/thumbs/720/${name}.webp`

// 由条目自身保存的原始图片地址反查变体，因此编辑过的预置条目不会沿用旧图。
export type MemberPhotoVariant = { thumb: string; gallery: string; detail: string; original: string }
const memberPhotoVariantBySource = new Map<string, MemberPhotoVariant>()
for (const member of members) {
  for (const set of memberPhotoSets) {
    const variants = {
      thumb: memberPhotoVariant(member.id, set.id, 'card'),
      gallery: `/media/members/gallery-720/${set.prefix ?? ''}${member.id}.webp`,
      detail: memberPhotoVariant(member.id, set.id, 'detail'),
      original: memberPhoto(member.id, set.id),
    }
    memberPhotoVariantBySource.set(memberPhoto(member.id, set.id), variants)
    if (set.id === 'lemon') memberPhotoVariantBySource.set(media(`lemon-${member.id}`), variants)
  }
}

export function memberPhotoVariantForSource(src: string) {
  return memberPhotoVariantBySource.get(src)
}

type TrackDetails = {
  lyrics?: string[]
  composition?: string[]
  arrangement?: string[]
  creditSources: Source[]
  releaseHistory?: { description: string; sources: Source[] }
}

type EditionDetails = {
  name: string
  note?: string
  fixed: string[]
  random: string[]
  source: Source
}

export type ReleaseCategory = 'comeback' | 'other'

export type Release = {
  id: string
  title: string
  date: string
  dateLabel?: string
  type: string
  category: ReleaseCategory
  description: string
  source: string
  additionalSources?: Source[]
  image?: string
  tracks?: string[]
  trackDetails?: Partial<Record<string, TrackDetails>>
  editions?: string[]
  editionDetails?: EditionDetails[]
  storeBenefits?: { channel: string; detail: string; source: Source }[]
}

const focusCreditsUrl = 'https://music.bugs.co.kr/album/4128980?wl_ref=list_ab_01'
const focusJapanBenefits = { label: '环球音乐日本限定特典公告', url: 'https://www.universal-music.co.jp/hearts2hearts/news/2025-10-21-2/' }
const rudeOriginalCredits = { label: 'Genie 韩语原版单曲与署名', url: 'https://www.genie.co.kr/detail/albumInfo?axnm=87287901' }
const rudeJapaneseRelease = { label: '日本官网日语单曲发行页', url: 'https://hearts2heartsofficial.jp/discography/rude_japan/' }
const rudeRemixRelease = { label: 'Melon 混音单曲发行页', url: 'https://www.melon.com/album/detail.htm?albumId=13105373' }
const rudeKoreanLyrics = ['박태원', 'danke', '이형석']
const rudeComposition = ['Sebastian Thott', 'Maya Rose', 'Arineh Karimi']
const chaseLyrics = ['KENZIE']
const chaseComposition = ['Lauren Faith', 'Hannah Yadi', 'Jorja Douglas', 'Renee Downer', 'Stella Quaresma', 'KENZIE', 'no2zcat']
const focusLyrics = ['KENZIE']
const focusComposition = ['David Wilson', 'Michael Matosic', 'Dewain Whitmore', 'Hailey Collier']
const iconicComposition = ['KENZIE', 'Ronny Svendsen', 'Adrian Thesen', 'Anne Judith Wik', 'Bobii Lewis']
const iconicArrangement = ['KENZIE', 'Ronny Svendsen', 'Pizzapunk']

const chaseTrackDetails: TrackDetails = {
  lyrics: chaseLyrics,
  composition: chaseComposition,
  arrangement: ['KENZIE', 'no2zcat', 'Lauren Faith'],
  creditSources: [{ label: 'Bugs 曲目与署名', url: 'https://music.bugs.co.kr/track/6290027?wl_ref=list_tr_08_chart' }],
}

const prettyPleaseDetails: TrackDetails = {
  lyrics: ['SAAY (SOULTRiii)'],
  composition: ['DEEZ (SOULTRiii)', 'SoulFish (SOULTRiii)', 'SAAY (SOULTRiii)'],
  arrangement: ['DEEZ (SOULTRiii)', 'SoulFish (SOULTRiii)'],
  creditSources: [{ label: 'Bugs 专辑介绍 · 第 3 首', url: focusCreditsUrl }],
  releaseHistory: {
    description: '2025.09.24 作为先行单曲发行，随后收录为 2025.10.20 发行的《FOCUS》数字版第 3 首。',
    sources: [
      { label: '先行单曲发行页', url: 'https://www.universal-music.co.jp/hearts2hearts/products/uu1as-02630/' },
      { label: '先行发行公告', url: 'https://www.universal-music.co.jp/hearts2hearts/news/2025-09-24-3/' },
      { label: '专辑曲目与发行日', url: 'https://www.universal-music.co.jp/hearts2hearts/products/uu1aa-01021/' },
    ],
  },
}

const focusTitleDetails: TrackDetails = {
  lyrics: focusLyrics,
  composition: focusComposition,
  arrangement: ['dwilly', 'Michael Matosic'],
  creditSources: [{ label: 'Bugs 专辑介绍 · 第 1 首', url: focusCreditsUrl }],
}

const rudeTrackDetails: TrackDetails = {
  lyrics: rudeKoreanLyrics,
  composition: rudeComposition,
  arrangement: ['Sebastian Thott'],
  creditSources: [rudeOriginalCredits],
  releaseHistory: {
    description: '2026.02.20 以韩语数位单曲发行。2026.03.18 推出《RUDE! (Japanese Ver.)》。2026.03.27，《iScreaM Vol.39 : RUDE! Remixes》收录《RUDE! (Silly Silky Remix)》和《RUDE! (yunji Remix)》。韩语原版于 2026.06.22 收录为《Lemon Tang》数字版第 6 首。',
    sources: [
      { label: '环球音乐韩语单曲公告', url: 'https://www.universal-music.co.jp/hearts2hearts/news/2026-02-18/' },
      rudeJapaneseRelease,
      rudeRemixRelease,
      { label: '环球音乐《Lemon Tang》曲目与日期', url: 'https://www.universal-music.co.jp/hearts2hearts/products/uu1aa-01089/' },
    ],
  },
}

const rudeJpTrackDetails: TrackDetails = {
  lyrics: ['原词 Park taewon、danke、Hyungsuk Lee', '日语词 Miri、YAGO'],
  composition: rudeComposition,
  arrangement: ['Sebastian Thott'],
  creditSources: [{ label: 'Bugs 日语版唱片说明', url: 'https://music.bugs.co.kr/album/4143410?wl_ref=list_ab_01' }],
  releaseHistory: {
    description: '改编自 2026.02.20 的韩语原版，2026.03.18 首次以日语数位单曲发行。后收录为日本出道单曲《ICONIC HEART》第 3 首，2026.08.10 上线数字版，2026.08.12 发行实体 CD。',
    sources: [
      rudeOriginalCredits,
      rudeJapaneseRelease,
      { label: '《ICONIC HEART》数字版曲目与日期', url: 'https://music.bugs.co.kr/album/4153263?wl_ref=list_ab_01' },
      { label: '环球音乐《ICONIC HEART》CD 曲目与日期', url: 'https://www.universal-music.co.jp/hearts2hearts/products/upch-80640/' },
    ],
  },
}

export const releases: Release[] = [
  {
    id: 'chase',
    category: 'comeback',
    title: 'The Chase',
    date: debutDate,
    type: '出道单曲专辑',
    description: 'Hearts2Hearts 以《The Chase》正式出道，专辑同时收录《Butterflies》，出道 15 天即获得首个音乐节目一位。',
    image: 'chase',
    source: 'https://music.apple.com/us/album/the-chase-single/1796402197',
    additionalSources: [
      { label: 'SMTOWN 官方商店（Package Ver.）', url: 'https://global.shop.smtown.com/products/the-1st-single-the-chase-package-ver' },
      { label: 'UNIVERSAL MUSIC STORE', url: 'https://store.universal-music.co.jp/products/l700001509' },
    ],
    tracks: ['The Chase', 'Butterflies'],
    trackDetails: {
      'The Chase': chaseTrackDetails,
      Butterflies: {
        lyrics: ['알맹 (XYXX)', '강은정'],
        composition: ['Amanda Thomsen', 'Daniel Michael Victor', 'Rasmus Gregersen'],
        arrangement: ['DMV & Ras'],
        creditSources: [
          { label: 'Bugs 曲目与署名', url: 'https://music.bugs.co.kr/track/6290028?wl_ref=list_tr_08_mab' },
          { label: 'SM 官方音源简介', url: 'https://www.youtube.com/watch?v=plS-KkQr0_s' },
        ],
      },
    },
    editions: [
      '数字发行（2025.02.24）',
      'Package Ver.（2025.02.24）',
      'Photo Book Ver. · A / B（2025.02.24）',
      'Mini Book Ver.（Smart Album）',
    ],
    editionDetails: [
      {
        name: 'Package Ver.',
        fixed: ['封套包装 1 款（190×210mm）', '写真册 1 册（44 页）', 'CD-R 及盒 1 套', '歌词海报 1 张', '纸皇冠模板 1 张', '贴纸 3 张', '别针徽章 2 枚', '冲印照片 8 张'],
        random: ['拍立得 1 张（8 选 1）', '明信片 1 张（2 选 1）', '个人小卡 1 张（8 选 1）', '团体小卡 1 张（4 选 1）'],
        source: { label: 'Ktown4u 规格', url: 'https://www.ktown4u.com/iteminfo?goods_no=132162' },
      },
      {
        name: 'Photo Book Ver.',
        note: '分为 A（Black）/ B（Orange）双版本封面。',
        fixed: ['封面 1 款（按版本）', '写真册 1 册（88 页）', 'CD-R 1 张', '歌词海报 1 张'],
        random: ['明信片 1 张（3 选 1）', '角色贴纸 1 张（4 选 1）', '个人小卡 1 张（8 选 1）', '团体小卡 1 张（4 选 1）'],
        source: { label: 'Discogs 发行资料', url: 'https://www.discogs.com/release/37574013-Hearts2Hearts-The-Chase' },
      },
      {
        name: 'Mini Book Ver.',
        note: '70 × 110 mm 包装共两款，每款配对应封面。',
        fixed: ['对应封面 1 款', '迷你写真册 1 册', 'Music NFC CD 1 枚'],
        random: ['迷你小卡 1 张（8 选 1）'],
        source: { label: 'Weverse 官方预售公告', url: 'https://shop.weverse.io/ja/shop/JPY/artists/213/notices/7445' },
      },
    ],
    storeBenefits: [
      {
        channel: 'Weverse Shop',
        detail: '购买活动商品附平台限定个人 / 小分队小卡。',
        source: { label: 'Weverse Shop 商品页', url: 'https://shop.weverse.io/en/shop/USD/artists/213/sales/35349' },
      },
      {
        channel: 'Ktown4u',
        detail: '活动商品附 Ktown4u 限定未公开小卡。',
        source: { label: 'Ktown4u 商品页', url: 'https://www.ktown4u.com/iteminfo?goods_no=132162' },
      },
      {
        channel: 'HMV（日本限定特典）',
        detail: '日本限定特典版附自拍小卡 1 张（9 选 1，网店与门店图案有别）及日本首次线下活动抽选序列号。',
        source: { label: 'HMV 发售公告', url: 'https://www.hmv.co.jp/news/article/250204119/' },
      },
      {
        channel: 'UNIVERSAL MUSIC STORE',
        detail: '日本官方进口渠道上架 Package Ver.（韩国发售日 2025.02.25，日本配送 2025.03.18 起）。',
        source: { label: 'UNIVERSAL MUSIC STORE 商品页', url: 'https://store.universal-music.co.jp/products/l700001509' },
      },
    ],
  },
  {
    id: 'style',
    category: 'comeback',
    title: 'STYLE',
    date: '2025-06-18',
    type: '数位单曲',
    description: '出道后的首支回归单曲，与出道曲《The Chase》双双在 Spotify 突破 1 亿次播放。',
    image: 'style',
    source: 'https://music.apple.com/us/album/style-single/1819694545',
    tracks: ['STYLE'],
    trackDetails: {
      STYLE: {
        lyrics: ['KENZIE'],
        composition: ['Mike Daley', 'Mitchell Owens', 'Adrian McKinnon', 'Sara Forsberg'],
        arrangement: ['Mike Daley', 'Mitchell Owens'],
        creditSources: [{ label: 'Bugs 曲目与署名', url: 'https://music.bugs.co.kr/track/6316614?wl_ref=list_tr_08_ab' }],
      },
    },
  },
  {
    id: 'pretty',
    category: 'comeback',
    title: 'Pretty Please',
    date: '2025-09-24',
    type: '先行单曲',
    description: '第一张迷你专辑《FOCUS》的先行曲。',
    image: 'pretty',
    source: 'https://www.universal-music.co.jp/hearts2hearts/products/uu1as-02630/',
    tracks: ['Pretty Please'],
    trackDetails: {
      'Pretty Please': prettyPleaseDetails,
    },
  },
  {
    id: 'focus',
    category: 'comeback',
    title: 'FOCUS',
    date: '2025-10-20',
    type: '第一张迷你专辑',
    description: '第一张迷你专辑，以同名主打《FOCUS》领衔，收录五首歌曲。',
    image: 'focus',
    source: 'https://music.apple.com/us/album/focus-the-1st-mini-album-ep/1841828519',
    tracks: ['FOCUS', 'Apple Pie', 'Pretty Please', 'Flutter', 'Blue Moon'],
    trackDetails: {
      FOCUS: focusTitleDetails,
      'Apple Pie': {
        lyrics: ['Ondine'],
        composition: ['Micah Gordon', 'Gina Kushka'],
        arrangement: ['Micah Gordon'],
        creditSources: [{ label: 'SM 官方音源简介', url: 'https://www.youtube.com/watch?v=4k_HiMxY_gg' }],
      },
      'Pretty Please': prettyPleaseDetails,
      Flutter: {
        lyrics: ['KENZIE'],
        composition: ['KENZIE', 'Andrew Choi', 'no2zcat', 'JSONG'],
        arrangement: ['KENZIE', 'no2zcat'],
        creditSources: [{ label: 'SM 官方音源简介', url: 'https://www.youtube.com/watch?v=sXApG5MkuNU' }],
      },
      'Blue Moon': {
        lyrics: ['조윤경', '강은유'],
        composition: ['Rasmus Gregersen', 'Daniel Michael Victor', 'Amanda Thomsen', 'haventseenyou'],
        arrangement: ['DMV & Ras', 'haventseenyou'],
        creditSources: [
          { label: 'Bugs 专辑介绍 · 第 5 首', url: focusCreditsUrl },
          { label: 'SM 官方音源简介', url: 'https://www.youtube.com/watch?v=GxOb7WY88NM' },
        ],
      },
    },
    additionalSources: [
      { label: 'SMTOWN 实体专辑', url: 'https://en.smtownandstore.com/category/h2hfocus/2923/' },
      focusJapanBenefits,
    ],
    editions: ['数字发行（2025.10.20）', 'Photobook Ver. / Rule Book Ver. / SMini Ver.', '日本限定特典版（2025.11.21）'],
    editionDetails: [
      {
        name: 'Photobook Ver.',
        note: '三种封面。三款共用写真内页与各随机封入的款式，CD-R 印面随封面版本变化。',
        fixed: ['封面 1 款', '写真册 1 册（88 页）', 'CD-R 1 张'],
        random: ['明信片 1 张（8 选 1）', '贴纸 1 张（4 选 1）', '折叠海报 1 张（3 选 1）', '个人小卡 1 张（8 选 1）', '团体小卡 1 张（3 选 1）'],
        source: { label: 'Weverse Shop 规格', url: 'https://shop.weverse.io/en/shop/USD/artists/213/sales/46753' },
      },
      {
        name: 'Rule Book Ver.',
        fixed: ['包装 1 款', '写真册 1 册（44 页）', 'Mini CD-R 1 张', '明信片 18 张（全套）', '别针徽章 1 枚', '折叠歌词海报 1 张'],
        random: ['插画贴纸 A 1 张（6 选 1）', '插画贴纸 B 1 张（8 选 1）', '个人小卡 1 张（8 选 1）', '小分队小卡 1 张（4 选 1）'],
        source: { label: 'Weverse Shop 规格', url: 'https://shop.weverse.io/en/shop/USD/artists/213/sales/46752' },
      },
      {
        name: 'SMini Ver.',
        note: '八种封面。Music NFC CD 需用支持 NFC 的手机和 Smart Music Card 应用读取。',
        fixed: ['封面 1 款', '钥匙扣珠链 1 条', 'Music NFC CD 1 张'],
        random: ['个人小卡 1 张（8 选 1）'],
        source: { label: 'Weverse Shop 规格', url: 'https://shop.weverse.io/en/shop/USD/artists/213/sales/45587' },
      },
    ],
    storeBenefits: [
      {
        channel: 'SMTOWN &STORE · Photobook Special Gift',
        detail: '活动商品每张附未公开自拍小卡 1 张（8 选 1）。',
        source: { label: '活动商品页', url: 'https://smtownandstore.com/product/special-gift-event-hearts2hearts-the-1st-mini-album-focus-photobook-ve/27571/' },
      },
      {
        channel: 'SMTOWN &STORE · SMini Lucky Draw',
        detail: 'Lucky Draw 活动商品每张附该活动未公开自拍小卡 1 张（8 选 1）。',
        source: { label: '活动商品页', url: 'https://smtownandstore.com/product/detail.html?product_no=27647' },
      },
      {
        channel: '日本限定 · 店铺自拍小卡',
        detail: 'UNIVERSAL MUSIC STORE、Weverse Shop、HMV（含 @Loppi、网店）和 Tower Records（含网店）的活动商品，每张先到先得附 1 张。每店各有 9 款，四店图案各异。',
        source: focusJapanBenefits,
      },
      {
        channel: '日本限定 · 抽选序列号',
        detail: '上述四个渠道及 ec board Hearts2Hearts STORE 的活动商品，每张先到先得附抽选用序列号 1 个。',
        source: focusJapanBenefits,
      },
    ],
  },
  {
    id: 'focus-remixes',
    category: 'other',
    title: 'FOCUS (Remixes)',
    date: '2025-11-21',
    type: '混音发行',
    description: 'SM Entertainment 与 ScreaM Records 发行的《FOCUS》混音合集。',
    image: 'focus-remixes',
    source: 'https://music.apple.com/us/album/focus-remixes-single/1853487058',
    additionalSources: [{ label: 'Spotify 曲目表', url: 'https://open.spotify.com/album/1yGMnRXU8uehPFHHZTXQZZ' }],
    tracks: ['FOCUS (Jaebin Remix)', 'FOCUS (DJ Seinfeld Remix)', 'FOCUS (Young Franco Remix)', 'FOCUS (sooyeon Remix)', 'FOCUS'],
    trackDetails: {
      'FOCUS (Jaebin Remix)': {
        lyrics: focusLyrics,
        composition: focusComposition,
        arrangement: ['Jaebin'],
        creditSources: [{ label: 'Apple Music 混音专辑资料', url: 'https://music.apple.com/us/album/focus-remixes-single/1853487058' }],
      },
      'FOCUS (DJ Seinfeld Remix)': {
        lyrics: focusLyrics,
        composition: focusComposition,
        arrangement: ['DJ Seinfeld'],
        creditSources: [{ label: 'Apple Music 混音专辑资料', url: 'https://music.apple.com/us/album/focus-remixes-single/1853487058' }],
      },
      'FOCUS (Young Franco Remix)': {
        lyrics: focusLyrics,
        composition: focusComposition,
        arrangement: ['Young Franco'],
        creditSources: [{ label: 'Apple Music 混音专辑资料', url: 'https://music.apple.com/us/album/focus-remixes-single/1853487058' }],
      },
      'FOCUS (sooyeon Remix)': {
        lyrics: focusLyrics,
        composition: focusComposition,
        arrangement: ['sooyeon'],
        creditSources: [{ label: 'Apple Music 混音专辑资料', url: 'https://music.apple.com/us/album/focus-remixes-single/1853487058' }],
      },
      FOCUS: focusTitleDetails,
    },
  },
  {
    id: 'chase-remixes',
    category: 'other',
    title: 'ScreaM Rookies : The Chase (Remixes)',
    date: '2025-12-17',
    type: '混音发行',
    description: 'ScreaM Rookies 企划收录《The Chase》的五首混音。',
    image: 'chase-remixes',
    source: 'https://www.melon.com/album/detail.htm?albumId=12442542',
    tracks: ['The Chase (0to Remix)', 'The Chase (YOHAN Remix)', 'The Chase (SONGUN Remix)', 'The Chase (Arti & Suchan Kim Remix)', 'The Chase (SOR Remix)'],
    trackDetails: {
      'The Chase (0to Remix)': {
        lyrics: chaseLyrics,
        composition: chaseComposition,
        arrangement: ['0to'],
        creditSources: [{ label: 'Melon 混音专辑资料', url: 'https://www.melon.com/album/detail.htm?albumId=12442542' }],
      },
      'The Chase (YOHAN Remix)': {
        lyrics: chaseLyrics,
        composition: chaseComposition,
        arrangement: ['YOHAN'],
        creditSources: [{ label: 'Melon 混音专辑资料', url: 'https://www.melon.com/album/detail.htm?albumId=12442542' }],
      },
      'The Chase (SONGUN Remix)': {
        lyrics: chaseLyrics,
        composition: chaseComposition,
        arrangement: ['SONGUN'],
        creditSources: [{ label: 'Melon 混音专辑资料', url: 'https://www.melon.com/album/detail.htm?albumId=12442542' }],
      },
      'The Chase (Arti & Suchan Kim Remix)': {
        lyrics: chaseLyrics,
        composition: chaseComposition,
        arrangement: ['Arti', 'Suchan Kim'],
        creditSources: [{ label: 'Melon 混音专辑资料', url: 'https://www.melon.com/album/detail.htm?albumId=12442542' }],
      },
      'The Chase (SOR Remix)': {
        lyrics: chaseLyrics,
        composition: chaseComposition,
        arrangement: ['SOR'],
        creditSources: [{ label: 'Melon 混音专辑资料', url: 'https://www.melon.com/album/detail.htm?albumId=12442542' }],
      },
    },
  },
  {
    id: 'rude',
    category: 'comeback',
    title: 'RUDE!',
    date: '2026-02-20',
    type: '数位单曲',
    description: '获得五次音乐节目冠军，并在 QQ 音乐 K-POP 周榜累计七周第一。后来收录于《Lemon Tang》。',
    image: 'rude',
    source: 'https://music.apple.com/us/album/rude-single/1875146814',
    additionalSources: [{ label: '日本官网成绩资料', url: profileSource }],
    tracks: ['RUDE!'],
    trackDetails: {
      'RUDE!': rudeTrackDetails,
    },
  },
  {
    id: 'rude-jp',
    category: 'comeback',
    title: 'RUDE! (Japanese Ver.)',
    date: '2026-03-18',
    type: '日语数位单曲',
    description: '组合发行的第一首日语歌曲，先行以数位单曲推出，后收录于日本出道单曲《ICONIC HEART》，并登上《THE FIRST TAKE》。',
    image: 'rude-jp',
    source: rudeJapaneseRelease.url,
    tracks: ['RUDE! (Japanese Ver.)'],
    trackDetails: {
      'RUDE! (Japanese Ver.)': rudeJpTrackDetails,
    },
  },
  {
    id: 'rude-remixes',
    category: 'other',
    title: 'iScreaM Vol.39 : RUDE! Remixes',
    date: '2026-03-27',
    type: '混音发行',
    description: 'ScreaM Records 的 iScreaM 系列第 39 辑，由 Silly Silky 和 yunji 分别为《RUDE!》制作混音。',
    image: 'rude-remixes',
    source: rudeRemixRelease.url,
    tracks: ['RUDE! (Silly Silky Remix)', 'RUDE! (yunji Remix)'],
    trackDetails: {
      'RUDE! (Silly Silky Remix)': {
        lyrics: rudeKoreanLyrics,
        composition: rudeComposition,
        arrangement: ['Silly Silky'],
        creditSources: [{ label: 'Melon 发行资料与制作名单 · 第 1 首', url: rudeRemixRelease.url }],
        releaseHistory: {
          description: '以 2026.02.20 的韩语原版为基础，2026.03.27 收录为《iScreaM Vol.39 : RUDE! Remixes》第 1 首。Silly Silky 负责乐器演奏及编程，与 IMLAY 共同混音，IMLAY 负责母带。',
          sources: [rudeOriginalCredits],
        },
      },
      'RUDE! (yunji Remix)': {
        lyrics: rudeKoreanLyrics,
        composition: rudeComposition,
        arrangement: ['yunji'],
        creditSources: [{ label: 'Melon 发行资料与制作名单 · 第 2 首', url: rudeRemixRelease.url }],
        releaseHistory: {
          description: '以 2026.02.20 的韩语原版为基础，2026.03.27 收录为《iScreaM Vol.39 : RUDE! Remixes》第 2 首。yunji 负责乐器演奏、编程及混音，박경선 @Boost Knob 负责母带。',
          sources: [rudeOriginalCredits],
        },
      },
    },
  },
  {
    id: 'lemon',
    category: 'comeback',
    title: 'Lemon Tang',
    date: '2026-06-22',
    type: '第二张迷你专辑',
    description: '以同名夏日主打《Lemon Tang》领衔，收录六首歌曲，赴冲绳拍摄 MV 并推出多款实体限定版本。',
    image: 'lemon',
    source: 'https://www.universal-music.co.jp/hearts2hearts/products/uu1aa-01089/',
    additionalSources: [{ label: '日本官网实体版本', url: 'https://hearts2heartsofficial.jp/discography/' }],
    tracks: ['Lemon Tang', '15-LOVE', 'Baby Steps', 'heart emoji (♡)', 'Secret Recipe', 'RUDE!'],
    trackDetails: {
      'Lemon Tang': {
        lyrics: ['KENZIE'],
        composition: ['KENZIE', 'Andrew Choi', 'no2zcat', 'JSONG', 'Rouno'],
        arrangement: ['KENZIE', 'no2zcat', 'Rouno'],
        creditSources: [{ label: 'Bugs 曲目与署名', url: 'https://music.bugs.co.kr/track/6480884?wl_ref=list_tr_08_chart' }],
      },
      '15-LOVE': {
        lyrics: ['황현 (MonoTree)'],
        composition: ['황현 (MonoTree)', 'NILD', '권애진 (MonoTree)', 'Anne Judith Wik', 'Louise Lindberg'],
        arrangement: ['황현 (MonoTree)', 'NILD'],
        creditSources: [{ label: 'Bugs 曲目与署名', url: 'https://music.bugs.co.kr/track/6480885?wl_ref=list_tr_08_ab' }],
      },
      'Baby Steps': {
        lyrics: ['PAPRIKAA'],
        composition: ['PAPRIKAA', '임정우'],
        arrangement: ['임정우', 'PAPRIKAA'],
        creditSources: [{ label: 'Melon 曲目与署名', url: 'https://www.melon.com/song/detail.htm?songId=602313596' }],
      },
      'heart emoji (♡)': {
        lyrics: ['Ondine'],
        composition: ['Lewis Jankel', 'Rachel Kanner', 'Frankie Day (THE HUB)'],
        arrangement: ['Shift K3Y'],
        creditSources: [{ label: 'Bugs 曲目与署名', url: 'https://music.bugs.co.kr/track/6480887?wl_ref=list_tr_08_ab' }],
      },
      'Secret Recipe': {
        lyrics: ['윤마치 (MRCH)'],
        composition: ['Arineh Karimi', 'Maia Wright', 'Bhavik Pattani'],
        arrangement: ['808BHAV808'],
        creditSources: [{ label: 'Bugs 曲目与署名', url: 'https://music.bugs.co.kr/track/6480888?wl_ref=list_tr_08_ab' }],
      },
      'RUDE!': rudeTrackDetails,
    },
    editions: [
      'Digital Release（2026.06.22）',
      'Japan Exclusive Ver. CD（PRON-1116 · 2026.07.03）',
      'Photo Book Ver. / Jewel Case Ver. / Summer Kit Ver.（2026.07.17）',
      'Sticker Ver. / Keyring Ver. SMART ALBUM（2026.07.17）',
    ],
  },
  {
    id: 'iconic',
    category: 'comeback',
    title: 'ICONIC HEART',
    date: '2026-08-10',
    dateLabel: '数字发行',
    type: '日本出道单曲',
    description: '日本出道单曲，收录《ICONIC HEART》及《Lemon Tang》《RUDE!》日语版。8 月 10 日上线，8 月 12 日发行实体 CD，并于当天开设「S2U JAPAN」。',
    image: 'iconic',
    source: 'https://hearts2heartsofficial.jp/news/2026081002/',
    additionalSources: [
      { label: '8 月 12 日实体发售与各版本', url: 'https://www.universal-music.co.jp/hearts2hearts/news/2026-07-06-2/' },
      { label: 'S2U JAPAN 开设公告', url: groupProfile.fanclubSource },
    ],
    tracks: ['ICONIC HEART', 'Lemon Tang (Japanese Ver.)', 'RUDE! (Japanese Ver.)'],
    trackDetails: {
      'ICONIC HEART': {
        lyrics: ['原词 KENZIE', '日语词 小林夏海'],
        composition: iconicComposition,
        arrangement: iconicArrangement,
        creditSources: [
          { label: '歌ネット 署名与歌词', url: 'https://www.uta-net.com/song/397441/' },
          { label: 'SM 官方音源简介', url: 'https://www.youtube.com/watch?v=O7s2qbk66qo' },
        ],
      },
      'Lemon Tang (Japanese Ver.)': {
        lyrics: ['原词 KENZIE', '日语词 Tokio Yano'],
        composition: ['KENZIE', 'Andrew Choi', 'no2zcat', 'JSONG', 'Rouno'],
        arrangement: ['KENZIE', 'no2zcat', 'Rouno'],
        creditSources: [{ label: '歌ネット 署名与歌词', url: 'https://www.uta-net.com/song/397440/' }],
      },
      'RUDE! (Japanese Ver.)': rudeJpTrackDetails,
    },
    editions: [
      'UNIVERSAL MUSIC STORE 限定盘（PDCN-5117 · 8cm CD + 6孔活页手账夹）',
      '初回限定盘 A（UPCH-89638 · 36p 写真册 + 贴纸）',
      '初回限定盘 B（UPCH-89639 · 信封纸艺 + 成员手写资料卡 + 海报）',
      '初回限定盘 C（UPCH-89640 · 明信片立架 + 9 张明信片 + 歌词本）',
      '初回限定盘 D（UPCH-89641 · 首字母串珠饰品 + 20p 歌词本）',
      '通常盘（UPCH-80640 · 20p 歌词本）',
    ],
  },
  {
    id: 'moonride',
    category: 'other',
    title: 'Moonride',
    date: '2026-09-09',
    type: '合作单曲',
    description: '与 Kia RV「Black Edition」合作发行的数位单曲，以轻快节拍搭配梦幻合成器音色与柔和人声，描绘月光下夜游兜风的自在瞬间。',
    image: 'https://i.ytimg.com/vi/hfftbNrp_lw/maxresdefault.jpg',
    source: 'https://hearts2heartsofficial.jp/news/20260909/',
    tracks: ['Moonride'],
    trackDetails: {
      Moonride: {
        lyrics: ['온딘 (Ondine)'],
        composition: ['Malibu Babie', 'Stephen Schmuldt', 'Shae Jacobs', 'Arineh Karimi', 'Hailey Collier'],
        arrangement: ['Malibu Babie', 'beats by breakfast', 'Shae Jacobs'],
        creditSources: [{ label: 'Bugs 曲目与署名', url: 'https://music.bugs.co.kr/track/6506509?wl_ref=list_tr_08_ab' }],
      },
    },
  },
  {
    id: 'iconic-kr',
    category: 'comeback',
    title: 'ICONIC HEART (Korean Ver.)',
    date: '2026-10-05',
    type: '数位单曲',
    description: '《ICONIC HEART》的韩语版本，官方 MV 于 10 月 18 日公开。',
    image: 'iconic-kr',
    source: 'https://music.apple.com/us/album/iconic-heart-korean-version-single/6816814497',
    tracks: ['ICONIC HEART (Korean Version)'],
    trackDetails: {
      'ICONIC HEART (Korean Version)': {
        lyrics: ['KENZIE'],
        composition: iconicComposition,
        arrangement: iconicArrangement,
        creditSources: [{ label: 'Melon 曲目与署名', url: 'https://www.melon.com/song/detail.htm?songId=603284438' }],
      },
    },
  },
  {
    id: 'candy',
    category: 'other',
    title: 'Candy Box Lover',
    date: '2026-10-11',
    type: '动画片尾曲',
    description: '为动画《Dessert Catch! Teenieping》第 14 集起创作的全新日语片尾主题曲，以甜点礼盒般的电子流行曲风表现心动与期待。',
    image: 'https://i.ytimg.com/vi/w4bU0H9DmW8/maxresdefault.jpg',
    source: 'https://hearts2heartsofficial.jp/news/20261010/',
    additionalSources: [{ label: '动画第 14 集起采用的公告', url: 'https://hearts2heartsofficial.jp/news/2026090802/' }],
    tracks: ['Candy Box Lover'],
    trackDetails: {
      'Candy Box Lover': {
        lyrics: ['2tros'],
        composition: ['2tros'],
        arrangement: ['2tros', 'HANAEL'],
        creditSources: [
          { label: 'Melon 曲目与署名', url: 'https://www.melon.com/song/detail.htm?songId=603348000' },
          { label: 'SM 官方音源简介', url: 'https://www.youtube.com/watch?v=w4bU0H9DmW8' },
        ],
      },
    },
  },
  {
    id: 'next',
    category: 'other',
    title: 'Next Chapter',
    date: '2026-10-16',
    type: '合作单曲',
    description: '为《Arena of Valor》十周年发行的合作单曲，于 2026 年 10 月 23 日泰国曼谷十周年赛事舞台首次现场演出。',
    image: 'https://i.ytimg.com/vi/YVN8O_YKBbA/maxresdefault.jpg',
    source: 'https://hearts2heartsofficial.jp/news/20261016/',
    additionalSources: [{ label: '数字发行完整曲目', url: 'https://www.melon.com/album/detail.htm?albumId=14759020' }],
    tracks: ['Next Chapter', 'Next Chapter (Instrumental)'],
    trackDetails: {
      'Next Chapter': {
        lyrics: ['이리스 (IRIS - MonoTree)', 'Yeow'],
        composition: ['WARMIT (MonoTree)', 'llosewin', '이리스 (IRIS - MonoTree)', 'Yeow'],
        arrangement: ['WARMIT (MonoTree)', 'llosewin'],
        creditSources: [
          { label: 'Bugs 曲目与署名', url: 'https://music.bugs.co.kr/track/6512360?wl_ref=list_tr_08_ab' },
          { label: 'Melon 发行资料', url: 'https://www.melon.com/album/detail.htm?albumId=14759020' },
        ],
      },
      'Next Chapter (Instrumental)': {
        lyrics: ['纯音乐（无作词）'],
        composition: ['WARMIT (MonoTree)', 'llosewin', '이리스 (IRIS - MonoTree)', 'Yeow'],
        arrangement: ['WARMIT (MonoTree)', 'llosewin'],
        creditSources: [{ label: 'Melon 发行资料', url: 'https://www.melon.com/album/detail.htm?albumId=14759020' }],
      },
    },
  },
]

export type LyricVersion = {
  id: string
  track: string
  version: '原版' | '日语原版' | '日语版' | '韩语版'
  checkedOn: string
} & (
  | { mode: 'pending'; reason: string }
  | { mode: 'external'; platform: string; url: string }
  | { mode: 'embed'; platform: string; url: string; embedUrl: string; videoLabel: string; readingSource: Source }
  | { mode: 'text'; platform: string; url: string; text: string; credit: string; permission: Source }
)

const lyricsCheckedOn = '2026-12-02'

const lyricVersions: LyricVersion[] = [
  {
    id: 'the-chase', track: 'The Chase', version: '原版', checkedOn: lyricsCheckedOn,
    mode: 'embed', platform: 'YouTube', videoLabel: '官方歌词视频',
    url: 'https://www.youtube.com/watch?v=80-Q7b1qaFg',
    embedUrl: 'https://www.youtube.com/embed/80-Q7b1qaFg?feature=oembed',
    readingSource: { label: '在 Bugs 查看歌词', url: 'https://music.bugs.co.kr/track/6290027?wl_ref=list_tr_08_chart' },
  },
  {
    id: 'butterflies', track: 'Butterflies', version: '原版', checkedOn: lyricsCheckedOn,
    mode: 'embed', platform: 'YouTube', videoLabel: '官方卡拉 OK 歌词视频',
    url: 'https://www.youtube.com/watch?v=baEB2UduZ_M',
    embedUrl: 'https://www.youtube.com/embed/baEB2UduZ_M?feature=oembed',
    readingSource: { label: '在 Bugs 查看歌词', url: 'https://music.bugs.co.kr/track/6290028?wl_ref=list_tr_08_mab' },
  },
  { id: 'style', track: 'STYLE', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6316614?wl_ref=list_tr_08_ab' },
  { id: 'pretty-please', track: 'Pretty Please', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6351094?wl_ref=list_tr_08_ab' },
  { id: 'focus', track: 'FOCUS', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6363774?wl_ref=list_tr_08_mab' },
  { id: 'apple-pie', track: 'Apple Pie', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6363775?wl_ref=list_tr_08_ab' },
  { id: 'flutter', track: 'Flutter', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6363776?wl_ref=list_tr_08_mab' },
  { id: 'blue-moon', track: 'Blue Moon', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6363777?wl_ref=list_tr_08_ab' },
  { id: 'rude', track: 'RUDE!', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6426604?wl_ref=list_tr_08_ar' },
  { id: 'lemon-tang', track: 'Lemon Tang', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6480884?wl_ref=list_tr_08_chart' },
  { id: '15-love', track: '15-LOVE', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6480885?wl_ref=list_tr_08_ab' },
  { id: 'baby-steps', track: 'Baby Steps', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Melon', url: 'https://www.melon.com/song/detail.htm?songId=602313596' },
  { id: 'heart-emoji', track: 'heart emoji (♡)', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6480887?wl_ref=list_tr_08_ab' },
  { id: 'secret-recipe', track: 'Secret Recipe', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6480888?wl_ref=list_tr_08_ab' },
  { id: 'iconic-heart', track: 'ICONIC HEART', version: '日语原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: '歌ネット', url: 'https://www.uta-net.com/song/397441/' },
  { id: 'moonride', track: 'Moonride', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6506509?wl_ref=list_tr_08_ab' },
  { id: 'candy-box-lover', track: 'Candy Box Lover', version: '日语原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Melon', url: 'https://www.melon.com/song/detail.htm?songId=603348000' },
  { id: 'next-chapter', track: 'Next Chapter', version: '原版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Bugs', url: 'https://music.bugs.co.kr/track/6512360?wl_ref=list_tr_08_ab' },
  { id: 'rude-jp', track: 'RUDE! (Japanese Ver.)', version: '日语版', checkedOn: lyricsCheckedOn, mode: 'external', platform: '歌ネット', url: 'https://www.uta-net.com/song/389850/' },
  { id: 'lemon-tang-jp', track: 'Lemon Tang (Japanese Ver.)', version: '日语版', checkedOn: lyricsCheckedOn, mode: 'external', platform: '歌ネット', url: 'https://www.uta-net.com/song/397440/' },
  { id: 'iconic-heart-kr', track: 'ICONIC HEART (Korean Version)', version: '韩语版', checkedOn: lyricsCheckedOn, mode: 'external', platform: 'Melon', url: 'https://www.melon.com/song/detail.htm?songId=603284438' },
]

// 按现有曲目名精确关联同一录音，异语版各有独立条目。
export const lyricsByTrack = new Map(lyricVersions.map((lyrics) => [lyrics.track, lyrics]))

export const featuredReleases = ['chase', 'focus', 'lemon'].map((id) => releases.find((release) => release.id === id)!)
export const latestRelease = releases.reduce((latest, release) => release.date > latest.date ? release : latest)

export type MemberActivity = {
  id: string
  members: readonly MemberId[]
  date: string
  dateNote: '播出日' | '发布日' | '首播日' | '活动日'
  category: '主持' | '嘉宾出演' | '正式采访' | '小分队合作'
  role: string
  title: string
  summary: string
  sources: readonly Source[]
}

export const memberActivities: readonly MemberActivity[] = [
  {
    id: 'carmen-a-na-idols-table-ep09',
    members: ['carmen', 'a-na'],
    date: '2026-12-01',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '固定阵容 / 嘉宾',
    title: 'Mnet Plus《IDOL’S TABLE》EP.09',
    summary: 'CARMEN 作为固定成员、A-NA 作为嘉宾共同出演《IDOL’S TABLE》第 9 集（12 月 1 日 Mnet Plus 公开，12 月 2 日 Mnet 播出）。',
    sources: [
      { label: 'Mnet Plus 官方 EP.09 片段', url: 'https://www.youtube.com/watch?v=f30BoYS1CfQ' },
      { label: 'Mnet Plus 官方 EP.09 先公开', url: 'https://www.youtube.com/watch?v=L6NCiN4wrL0' },
    ],
  },
  {
    id: 'jiwoo-yuha-stella-quiet-game-ep6',
    members: ['jiwoo', 'yuha', 'stella'],
    date: '2026-11-20',
    dateNote: '发布日',
    category: '小分队合作',
    role: '固定主持 / 嘉宾',
    title: 'Google Play Korea《安静的游戏部》EP.06（조용한 게임부）',
    summary: 'JIWOO 与 YUHA 担任《安静的游戏部》固定主持，STELLA 作为嘉宾共同出演第 6 集，与 Mimiminu 展开游戏挑战。',
    sources: [{ label: 'Google Play Korea 官方正片', url: 'https://www.youtube.com/watch?v=39fg0f1lBj0' }],
  },
  {
    id: 'carmen-jiwoo-yuha-ghost-talk',
    members: ['carmen', 'jiwoo', 'yuha'],
    date: '2026-11-09',
    dateNote: '播出日',
    category: '嘉宾出演',
    role: '特别学生嘉宾',
    title: 'MBC《深夜怪谈会》第 6 季 EP.20（심야괴담회）',
    summary: 'CARMEN、JIWOO 与 YUHA 共同出演 MBC 恐怖脱口秀《深夜怪谈会》第 6 季第 20 集“深夜怪谈学校”特辑。',
    sources: [{ label: 'MBCentertainment 官方片段', url: 'https://www.youtube.com/watch?v=Rd6TCPIZTBY' }],
  },
  {
    id: 'carmen-idols-table',
    members: ['carmen'],
    date: '2026-10-06',
    dateNote: '首播日',
    category: '嘉宾出演',
    role: '节目出演阵容',
    title: 'Mnet Plus 原创全球美食脱口秀《IDOL’S TABLE》',
    summary: 'CARMEN 入选 Mnet Plus 原创 K-FOOD 谈话节目《IDOL’S TABLE》首发阵容（10 月 6 日 Mnet Plus 首播，次日 Mnet 播出），并持续参与餐桌美食对谈与互动挑战。',
    sources: [
      { label: 'Mnet Plus Original 官方 X 预告', url: 'https://x.com/mnetplus_og/status/2099699156164247652' },
      { label: 'Mnet Plus 官方 EP.09 先公开', url: 'https://www.youtube.com/watch?v=L6NCiN4wrL0' },
    ],
  },
  {
    id: 'carmen-stella-juun-ye-on-jamdeunoe',
    members: ['carmen', 'stella', 'juun', 'ye-on'],
    date: '2026-09-13',
    dateNote: '发布日',
    category: '小分队合作',
    role: '小分队嘉宾',
    title: '《Jamdeunoe House》（잠드뇌하우스）',
    summary: 'CARMEN、STELLA、JUUN 与 YE-ON 四人小分队共同出演《Jamdeunoe House》，分享宿舍作息、睡眠习惯与日常趣事。',
    sources: [{ label: '官方频道正片', url: 'https://www.youtube.com/watch?v=dZG2TbJz6uM' }],
  },
  {
    id: 'carmen-stella-johnny-says',
    members: ['carmen', 'stella'],
    date: '2026-09-02',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '嘉宾',
    title: '《Johnny Says》EP.29（쟌소리）',
    summary: 'CARMEN 与 STELLA 做客 JOHNNY 主持的滑冰场烦恼咨询特辑第 29 集，在冰场上交流并回应观众来信话题。',
    sources: [{ label: '쟌소리 官方正片', url: 'https://www.youtube.com/watch?v=_90GndCySTw' }],
  },
  {
    id: 'jiwoo-ian-inkigayo-1322',
    members: ['jiwoo', 'ian'],
    date: '2026-08-30',
    dateNote: '播出日',
    category: '主持',
    role: '特别主持',
    title: 'SBS《人气歌谣》EP.1322 特别 MC',
    summary: 'JIWOO 与 IAN 共同担任 2026 年 8 月 30 日播出的 SBS《人气歌谣》第 1322 集特别 MC，负责当期舞台主持串场。',
    sources: [{ label: 'SBS 인기가요 官方 X 公告', url: 'https://x.com/inga_sbs/status/2093223581119582217' }],
  },
  {
    id: 'yuha-a-na-kyakya-picnic',
    members: ['yuha', 'a-na'],
    date: '2026-08-27',
    dateNote: '发布日',
    category: '小分队合作',
    role: '小分队嘉宾',
    title: 'Kia Korea《Kyakya Picnic》番外篇（꺄꺄피크닉）',
    summary: 'YUHA 与 A-NA 共同出演起亚汽车官方频道企划《Kyakya Picnic》番外篇，挑战演技情景短剧与互动环节。',
    sources: [{ label: 'Kia Korea 官方正片', url: 'https://www.youtube.com/watch?v=eIcAV0e8vA0' }],
  },
  {
    id: 'yuha-juun-ian-ye-on-you-in-radio',
    members: ['yuha', 'juun', 'ian', 'ye-on'],
    date: '2026-08-26',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '嘉宾',
    title: '《YOU IN RADIO》第 3 季 EP.19（유인라디오）',
    summary: 'YUHA、JUUN、IAN 与 YE-ON 共同做客刘仁娜主持的网络电台综艺《YOU IN RADIO》第 3 季第 19 集，分享队内日常与问答互动。',
    sources: [{ label: '유인라디오 官方正片', url: 'https://www.youtube.com/watch?v=4yAre4qlFXw' }],
  },
  {
    id: 'ian-gayo-daejeon-summer',
    members: ['ian'],
    date: '2026-08-09',
    dateNote: '活动日',
    category: '主持',
    role: '正式主持',
    title: '2026 SBS 歌谣大战 Summer MC',
    summary: 'IAN 搭档 RIIZE 成灿、NCT WISH Sion 担任在韩国日山 KINTEX 举办的 2026 SBS 歌谣大战 Summer 正式 MC。',
    sources: [{ label: 'Soompi MC 阵容确认报道', url: 'https://www.soompi.com/article/1854247wpp/riizes-sungchan-hearts2hearts-ian-and-nct-wishs-sion-confirmed-to-host-2026-sbs-gayo-daejeon' }],
  },
  {
    id: 'jiwoo-sana-fridge',
    members: ['jiwoo'],
    date: '2026-08-06',
    dateNote: '发布日',
    category: '正式采访',
    role: '受访者 / 单人嘉宾',
    title: '《Sana 的冰箱访谈》EP.20（사나의 냉터뷰）',
    summary: 'JIWOO 单独做客 117 STUDIO 制作、Sana 主持的《冰箱访谈》第 20 集，公开最爱零食与随身冰箱，并分享个人近况与出演感想。',
    sources: [{ label: '일일칠 - 117 官方正片', url: 'https://www.youtube.com/watch?v=s0mYJkEBlqo' }],
  },
  {
    id: 'a-na-animal-farm',
    members: ['a-na'],
    date: '2026-07-12',
    dateNote: '播出日',
    category: '主持',
    role: '特别主持',
    title: 'SBS《TV 动物农场》EP.1280–1281（7 月 12 日、19 日）特别 MC',
    summary: 'A-NA 连续两周（2026 年 7 月 12 日第 1280 集与 7 月 19 日第 1281 集）担任 SBS《TV 动物农场》特别 MC；SBS 节目组与 SM Entertainment 表示她平时常与家人一起收看该节目。',
    sources: [{ label: 'Newsen 节目组及 SM 通报报道', url: 'https://m.entertain.naver.com/home/article/609/0001144540' }],
  },
  {
    id: 'a-na-yuha-stella-music-core-0704',
    members: ['yuha', 'stella', 'a-na'],
    date: '2026-07-04',
    dateNote: '播出日',
    category: '主持',
    role: '特别主持',
    title: 'MBC《Show! 音乐中心》EP.953 特别 MC',
    summary: 'A-NA、YUHA 与 STELLA 共同担任 2026 年 7 月 4 日播出的 MBC《Show! 音乐中心》第 953 集特别 MC。',
    sources: [{ label: 'MBCkpop 官方节目片段', url: 'https://www.youtube.com/watch?v=K9ou0Mjbm7Y' }],
  },
  {
    id: 'carmen-jiwoo-unicef',
    members: ['carmen', 'jiwoo'],
    date: '2026-07-03',
    dateNote: '发布日',
    category: '正式采访',
    role: '受访者',
    title: '联合国儿童基金会《未来面试官》EP.07（미래면접관）',
    summary: 'JIWOO 与 CARMEN 作为第 7 集“面试者”做客韩国联合国儿童基金会官方节目，回答四位儿童面试官关于传递希望、儿童议题与成长设想的提问。',
    sources: [{ label: '유니세프 官方正片', url: 'https://www.youtube.com/watch?v=xnvGRflUUlA' }],
  },
  {
    id: 'jiwoo-carmen-ye-on-grandmother-house',
    members: ['carmen', 'jiwoo', 'ye-on'],
    date: '2026-07-01',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '嘉宾',
    title: '《月刊奶奶家》EP.03（월간 할매집）',
    summary: 'CARMEN、JIWOO 与 YE-ON 共同出演网络综艺《月刊奶奶家》第 3 集，体验跨世代料理与对谈互动。',
    sources: [{ label: '월간 할매집 官方正片', url: 'https://www.youtube.com/watch?v=RzcIatCkydc' }],
  },
  {
    id: 'carmen-juun-wide-kpop-news',
    members: ['carmen', 'juun'],
    date: '2026-06-30',
    dateNote: '发布日',
    category: '正式采访',
    role: '受访者',
    title: 'Mnet Plus《WiDE K-POP NEWS》半语问答特辑',
    summary: 'CARMEN 与 JUUN 在《Lemon Tang》回归期共同出演 Mnet Plus《WiDE K-POP NEWS》“Banmal-mode Q&A”半语问答采访。',
    sources: [{ label: 'Mnet Plus 官方正片', url: 'https://www.mnetplus.world/media/en/videos/6a434685205f96595d923cbf' }],
  },
  {
    id: 'ian-ye-on-baby-beast',
    members: ['ian', 'ye-on'],
    date: '2026-06-29',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '嘉宾',
    title: '《아기맹수 김시현》“Lemon Tang x 辣炒猪肉”特辑',
    summary: 'IAN 与 YE-ON 在《Lemon Tang》回归期共同做客《아기맹수 김시현》频道，围绕辣炒猪肉料理展开试吃与对谈互动。',
    sources: [{ label: '아기맹수 김시현 官方正片', url: 'https://www.youtube.com/watch?v=Idogbb3HV9k' }],
  },
  {
    id: 'jiwoo-a-na-ian-gag-concert',
    members: ['jiwoo', 'a-na', 'ian'],
    date: '2026-06-28',
    dateNote: '播出日',
    category: '嘉宾出演',
    role: '特别嘉宾',
    title: 'KBS2《搞笑演唱会》“公开审判”单元（개그콘서트）',
    summary: 'JIWOO、A-NA 与 IAN 于 6 月 24 日参与录制、6 月 28 日播出的 KBS2《搞笑演唱会》“公开审判”环节，在《Lemon Tang》回归期惊喜客串。',
    sources: [{ label: 'KBS Entertain 官方片段', url: 'https://www.youtube.com/watch?v=Ck1t2HKbUNI' }],
  },
  {
    id: 'jiwoo-juun-a-na-bread-unnie',
    members: ['jiwoo', 'juun', 'a-na'],
    date: '2026-06-26',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '嘉宾',
    title: '金软景《面包姐姐》“排球好好”EP.10（식빵언니 김연경）',
    summary: 'JIWOO、JUUN 与 A-NA 共同出演排球选手金软景频道《面包姐姐》企划“배좋좋”第 10 集，体验排球训练与趣味对决。',
    sources: [{ label: '식빵언니 김연경 官方播放列表', url: 'https://www.youtube.com/playlist?list=PL3f0HCKpoxqzVG1B3_SF7HklftMWYxGvI' }],
  },
  {
    id: 'jiwoo-yuha-quiet-game-club',
    members: ['jiwoo', 'yuha'],
    date: '2026-06-26',
    dateNote: '首播日',
    category: '主持',
    role: '固定主持',
    title: 'Google Play Korea《安静的游戏部》固定主持（조용한 게임부）',
    summary: 'JIWOO 与 YUHA 搭档 Mimiminu 担任 Google Play Korea 企划《安静的游戏部》固定主持，自 6 月 26 日首播起持续主持至第 6 集（含 7 月 21 日特别篇）。',
    sources: [
      { label: 'Google Play Korea 首播正片', url: 'https://www.youtube.com/watch?v=K8iH7w7piag' },
      { label: '《安静的剧场部》特别篇', url: 'https://www.youtube.com/watch?v=X9PyU8nuosg' },
    ],
  },
  {
    id: 'yuha-stella-ian-hyells-club',
    members: ['yuha', 'stella', 'ian'],
    date: '2026-06-26',
    dateNote: '发布日',
    category: '正式采访',
    role: '受访者 / 嘉宾',
    title: '惠利《Hyell’s Club》ep77（혤’s club）',
    summary: 'YUHA、STELLA 与 IAN 共同做客惠利主持的《Hyell’s Club》第 77 集，在《Lemon Tang》回归期进行真假问答与主题对谈。',
    sources: [{ label: '혜리 官方正片', url: 'https://www.youtube.com/watch?v=v66pVw6TR2Q' }],
  },
  {
    id: 'ian-mr-house-husband',
    members: ['ian'],
    date: '2026-06-13',
    dateNote: '播出日',
    category: '嘉宾出演',
    role: '单人嘉宾 / 特别 MC',
    title: 'KBS2《做家务的男人们 2》EP.447（살림하는 남자들）',
    summary: 'IAN 单独出演 2026 年 6 月 13 日播出的 KBS2 观察综艺《做家务的男人们 2》第 447 集。',
    sources: [{ label: 'Newsen 播出报道', url: 'https://m.newsen.com/news_view.php?uid=202606132126532110' }],
  },
  {
    id: 'a-na-music-core-final',
    members: ['a-na'],
    date: '2026-05-02',
    dateNote: '播出日',
    category: '主持',
    role: '固定主持',
    title: 'MBC《Show! 音乐中心》固定 MC 毕业场（末放）',
    summary: 'A-NA 完成自 2025 年 3 月起约 1 年 2 个月的固定 MC 任期，于 2026 年 5 月 2 日生放送正式毕业。',
    sources: [
      { label: 'iMBC 毕业报道', url: 'https://enews.imbc.com/News/RetrieveNewsInfo/502971' },
      { label: 'MBCkpop 末放 MC 切段', url: 'https://www.youtube.com/watch?v=m-KP3nkjMbo' },
    ],
  },
  {
    id: 'stella-ian-inkigayo-0308',
    members: ['stella', 'ian'],
    date: '2026-03-08',
    dateNote: '播出日',
    category: '主持',
    role: '特别主持',
    title: 'SBS《人气歌谣》3 月第 2 周特别 MC',
    summary: 'STELLA 与 IAN 搭档固定 MC 李贤（이현）共同担任 2026 年 3 月 8 日播出的 SBS《人气歌谣》特别 MC。',
    sources: [{ label: 'SBS 官方 MC 切段合集', url: 'https://www.youtube.com/watch?v=_tghsmBktNk' }],
  },
  {
    id: 'a-na-music-core-0307',
    members: ['a-na'],
    date: '2026-03-07',
    dateNote: '播出日',
    category: '主持',
    role: '固定主持',
    title: 'MBC《Show! 音乐中心》3 月第 1 周直播（固定 MC）',
    summary: 'A-NA 以固定 MC 身份主持 2026 年 3 月 7 日播出的 MBC《Show! 音乐中心》，当期与金奎彬及同团特别 MC YUHA 共同担任主持。',
    sources: [{ label: 'MBC TV-People 官方 MC 切段合集', url: 'https://www.youtube.com/watch?v=p0eN9CnV82c' }],
  },
  {
    id: 'yuha-music-core-0307',
    members: ['yuha'],
    date: '2026-03-07',
    dateNote: '播出日',
    category: '主持',
    role: '特别主持',
    title: 'MBC《Show! 音乐中心》3 月第 1 周直播（特别 MC）',
    summary: 'YUHA 作为特别 MC 出演 2026 年 3 月 7 日播出的 MBC《Show! 音乐中心》，与同团固定 MC A-NA 及金奎彬搭档主持。',
    sources: [{ label: 'MBC TV-People 官方 MC 切段合集', url: 'https://www.youtube.com/watch?v=p0eN9CnV82c' }],
  },
  {
    id: 'jiwoo-juun-spoiler-king',
    members: ['jiwoo', 'juun'],
    date: '2026-03-01',
    dateNote: '播出日',
    category: '小分队合作',
    role: '小分队电台嘉宾 / 受访者',
    title: 'MBC FM4U《剧透王高永培》（스포왕 고영배）',
    summary: 'JIWOO 与 JUUN 以「우주즈」小分队组合做客高永培主持的 MBC 电台节目，在《RUDE!》活动期分享近况问答。',
    sources: [{ label: 'MBC IDOL RADIO UNIVERSE 官方完整版', url: 'https://www.youtube.com/watch?v=ErsxVS1MqUQ' }],
  },
  {
    id: 'jiwoo-yuha-ian-mcountdown-917',
    members: ['jiwoo', 'yuha', 'ian'],
    date: '2026-02-26',
    dateNote: '播出日',
    category: '主持',
    role: '特别主持',
    title: 'Mnet《M COUNTDOWN》EP.917 特别 MC',
    summary: 'JIWOO、YUHA 与 IAN 在《RUDE!》回归当期共同担任 Mnet《M COUNTDOWN》第 917 集特别 MC。',
    sources: [{ label: 'Mnet K-POP 官方 MC 切段合集', url: 'https://www.youtube.com/watch?v=eZ72MffRGxg' }],
  },
  {
    id: 'yuha-juun-bada-lee',
    members: ['yuha', 'juun'],
    date: '2026-02-26',
    dateNote: '发布日',
    category: '小分队合作',
    role: '小分队嘉宾',
    title: 'STUDIO GL1DE《练习室 Bada 老师》Ep.43（연습실 바다쌤）',
    summary: 'YUHA 与 JUUN 组成小分队做客编舞师 Bada Lee 主持的第 43 集舞蹈对谈节目，交流《RUDE!》舞台编排。',
    sources: [{ label: '바다 리 Bada Lee 官方正片', url: 'https://www.youtube.com/watch?v=P8FDMruoUdg' }],
  },
  {
    id: 'stella-ian-call-me-baby',
    members: ['stella', 'ian'],
    date: '2026-03-06',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '嘉宾',
    title: '《Call Me Baby》EP.22',
    summary: 'STELLA 与 IAN 共同做客儿童主持网络节目《Call Me Baby》第 22 集，围绕《RUDE!》回归期展开趣味访谈互动。',
    sources: [{ label: 'Call Me Baby 官方正片', url: 'https://www.youtube.com/watch?v=LhQSxRc8D8E' }],
  },
  {
    id: 'yuha-a-na-wide-kpop-news',
    members: ['yuha', 'a-na'],
    date: '2026-03-04',
    dateNote: '发布日',
    category: '正式采访',
    role: '受访者',
    title: 'Mnet Plus《WiDE K-POP NEWS》半语问答特辑',
    summary: 'YUHA 与 A-NA 在《RUDE!》回归期共同出演 Mnet Plus《WiDE K-POP NEWS》“Banmal-mode Q&A”半语问答采访。',
    sources: [{ label: 'Mnet Plus 官方正片', url: 'https://www.mnetplus.world/media/en/videos/69a7b62b93a30f4c7b15be17' }],
  },
  {
    id: 'a-na-ian-halmyungsoo',
    members: ['a-na', 'ian'],
    date: '2026-02-27',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '嘉宾',
    title: '《割明秀》EP.277（할명수）',
    summary: 'A-NA 与 IAN 共同做客朴明秀主持的网络综艺《割明秀》第 277 集，体验扭蛋与手作装饰互动。',
    sources: [{ label: '할명수 官方正片', url: 'https://www.youtube.com/watch?v=Ie8XeanwG6g' }],
  },
  {
    id: 'yuha-stella-bae-sungjae-ten',
    members: ['yuha', 'stella'],
    date: '2026-02-26',
    dateNote: '播出日',
    category: '嘉宾出演',
    role: '电台嘉宾',
    title: 'SBS Power FM《裴成宰的 TEN》（배성재의 텐）',
    summary: 'YUHA 与 STELLA 共同出演 SBS Power FM《裴成宰的 TEN》“Produce 1077”环节（2 月 26 日直播录制，3 月 1 日正式播出）。',
    sources: [{ label: 'SBS Radio 官方完整版', url: 'https://www.youtube.com/watch?v=FmTfEffk_qs' }],
  },
  {
    id: 'jiwoo-carmen-a-na-ye-on-mimiminu',
    members: ['carmen', 'jiwoo', 'a-na', 'ye-on'],
    date: '2026-02-23',
    dateNote: '发布日',
    category: '小分队合作',
    role: '小分队嘉宾',
    title: '《Mimiminu 的角落分析》EP.12（미미미누의 방구석 분석）',
    summary: 'JIWOO、CARMEN、A-NA 与 YE-ON 四人小分队共同出演 Mimiminu 主持的第 12 集歌曲解析特辑。',
    sources: [{ label: '미미미누 官方正片', url: 'https://www.youtube.com/watch?v=czcsP53TVF8' }],
  },
  {
    id: 'jiwoo-juun-a-na-mbc-gayo-anymotion',
    members: ['jiwoo', 'juun', 'a-na'],
    date: '2025-12-31',
    dateNote: '播出日',
    category: '小分队合作',
    role: '特别合作舞台',
    title: '2025 MBC 歌谣大祭典《Anymotion》合作舞台',
    summary: 'JIWOO、JUUN 与 A-NA 组成三人小分队在 2025 MBC 歌谣大祭典呈现李孝利《Anymotion》特别翻唱舞台（练习室版于 2026 年 1 月 3 日公开）。',
    sources: [{ label: 'MBCentertainment 官方舞台', url: 'https://www.youtube.com/watch?v=5Y1YaNFzgsk' }],
  },
  {
    id: 'ian-mbc-gayo-up',
    members: ['ian'],
    date: '2025-12-31',
    dateNote: '播出日',
    category: '小分队合作',
    role: '特别舞台',
    title: '2025 MBC 歌谣大祭典《UP (KARINA Solo)》舞台',
    summary: 'IAN 在 2025 MBC 歌谣大祭典呈现 aespa KARINA 个人曲《UP》特别翻跳舞台（练习室版于 2026 年 1 月 3 日公开）。',
    sources: [{ label: 'MBCentertainment 官方舞台', url: 'https://www.youtube.com/watch?v=JzrdmC7E1q8' }],
  },
  {
    id: 'jiwoo-yuha-stella-juun-hi-seulgi',
    members: ['jiwoo', 'yuha', 'stella', 'juun'],
    date: '2025-10-31',
    dateNote: '发布日',
    category: '小分队合作',
    role: '小分队嘉宾',
    title: '《Hi Seulgi 摄影棚》（슬기네 사진관）',
    summary: 'JIWOO、YUHA、STELLA 与 JUUN 四人小分队在《FOCUS》回归期做客 Red Velvet 瑟琪个人频道节目。',
    sources: [{ label: '하이슬기 Hi Seulgi 官方正片', url: 'https://www.youtube.com/watch?v=JyLrSZaReKs' }],
  },
  {
    id: 'jiwoo-a-na-ian-workdol',
    members: ['jiwoo', 'a-na', 'ian'],
    date: '2025-10-30',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '特别打工生 / 嘉宾',
    title: 'Workman 外传《Workdol》爱宝乐园篇（워크돌）',
    summary: 'JIWOO、A-NA 与 IAN 共同出演《Workdol》爱宝乐园特别篇，担任一日动物园兼职生完成看护与体验任务。',
    sources: [{ label: 'Workman 官方正片', url: 'https://www.youtube.com/watch?v=14BvvGZzGsQ' }],
  },
  {
    id: 'carmen-a-na-eunchae-diary',
    members: ['carmen', 'a-na'],
    date: '2025-10-23',
    dateNote: '发布日',
    category: '正式采访',
    role: '受访者 / 嘉宾',
    title: 'KBS《恩采的明星日记》外传（은채의 스타일기 외전）',
    summary: 'CARMEN 与 A-NA 在《FOCUS》回归期共同做客洪恩采主持的《恩采的明星日记》外传特别篇。',
    sources: [{ label: 'KBS Kpop 官方正片', url: 'https://www.youtube.com/watch?v=JeIx_j4UI6M' }],
  },
  {
    id: 'ian-amazing-saturday',
    members: ['ian'],
    date: '2025-10-18',
    dateNote: '播出日',
    category: '嘉宾出演',
    role: '单人嘉宾',
    title: 'tvN《惊人的星期六》（놀라운 토요일）',
    summary: 'IAN 单独出演 2025 年 10 月 18 日播出的 tvN 音乐竞猜综艺《惊人的星期六》。',
    sources: [{ label: 'tvN 디글 :Diggle 官方 4K 片段', url: 'https://www.youtube.com/watch?v=-w76HqnkHxU' }],
  },
  {
    id: 'carmen-ye-on-simple-labor',
    members: ['carmen', 'ye-on'],
    date: '2025-10-15',
    dateNote: '发布日',
    category: '嘉宾出演',
    role: '嘉宾',
    title: 'Workman 外传《单纯劳动》（단순노동）',
    summary: 'CARMEN 与 YE-ON 做客严泰九主持的手工脱口秀《单纯劳动》，在制作黑芝麻韩果茶食的过程中完成访谈与互动。',
    sources: [{ label: '워크맨-Workman 官方正片', url: 'https://www.youtube.com/watch?v=NvVBrNAjmRg' }],
  },
  {
    id: 'jiwoo-inkigayo-1284',
    members: ['jiwoo'],
    date: '2025-09-28',
    dateNote: '播出日',
    category: '主持',
    role: '特别主持',
    title: 'SBS《人气歌谣》EP.1284 特别 MC',
    summary: 'JIWOO 搭档 CORTIS 主训、建浩担任 2025 年 9 月 28 日播出的 SBS《人气歌谣》第 1284 集特别 MC。',
    sources: [{ label: 'SBS 官方 MC 切段合集', url: 'https://www.youtube.com/watch?v=c0CtBhKWiRw' }],
  },
  {
    id: 'jiwoo-ian-andersson-bell',
    members: ['jiwoo', 'ian'],
    date: '2025-09-01',
    dateNote: '活动日',
    category: '嘉宾出演',
    role: '品牌秀场嘉宾',
    title: '2026 S/S 首尔时装周 Andersson Bell 开幕秀',
    summary: 'JIWOO 与 IAN 受邀出席在首尔德寿宫石墙路举办的 2026 S/S 首尔时装周 Andersson Bell 开幕大秀拍照墙。',
    sources: [{ label: '媒体现场红毯视频', url: 'https://www.youtube.com/watch?v=TnlzLC6Hh1k' }],
  },
  {
    id: 'a-na-music-core-ulsan',
    members: ['a-na'],
    date: '2025-08-04',
    dateNote: '活动日',
    category: '主持',
    role: '特辑主持',
    title: '2025 蔚山夏日音乐节 x MBC《Show! 音乐中心》特辑 MC',
    summary: 'A-NA 搭档 TWS 道勋担任 2025 年 8 月 4 日录制的蔚山夏日音乐节《Show! 音乐中心》特辑 MC（8 月 9 日电视台播出）。',
    sources: [{ label: 'MBCkpop 官方节目切段', url: 'https://www.youtube.com/watch?v=pB6_dJ5Qj6Q' }],
  },
  {
    id: 'a-na-music-core-japan',
    members: ['a-na'],
    date: '2025-07-05',
    dateNote: '活动日',
    category: '主持',
    role: '特辑主持',
    title: '2025 MBC《Show! 音乐中心 in JAPAN》主 MC',
    summary: 'A-NA 于 2025 年 7 月 5 日、6 日在日本埼玉西武巨蛋搭档 SHINee 珉豪、ZEROBASEONE 金奎彬担任海外特辑主 MC。',
    sources: [{ label: '官方活动新闻稿', url: 'https://prtimes.jp/main/html/rd/p/000000003.000161393.html' }],
  },
  {
    id: 'jiwoo-ian-lg-twins',
    members: ['jiwoo', 'ian'],
    date: '2025-06-12',
    dateNote: '活动日',
    category: '嘉宾出演',
    role: '开球 / 试打嘉宾',
    title: 'KBO 联赛 LG Twins 主场开球与试打',
    summary: 'JIWOO 与 IAN 受邀于首尔蚕室棒球场为 LG Twins 对阵 SSG Landers 的比赛担任开球与试打嘉宾。',
    sources: [{ label: 'MK 体育现场报道', url: 'https://www.mk.co.kr/en/hot-issues/11342055' }],
  },
  {
    id: 'jiwoo-seoul-wonder-show',
    members: ['jiwoo'],
    date: '2025-04-30',
    dateNote: '活动日',
    category: '主持',
    role: '正式主持',
    title: '2025 首尔春季庆典“Seoul Wonder Show”MC',
    summary: 'JIWOO 在首尔世界杯体育场搭档魏嘏隽、NMIXX 圭珍担任 2025 首尔春季庆典开幕公演“Seoul Wonder Show”MC。',
    sources: [{ label: 'KBS Kpop 官方现场片段', url: 'https://www.youtube.com/watch?v=pSl1WvKBsjA' }],
  },
  {
    id: 'a-na-music-core-fixed-tenure',
    members: ['a-na'],
    date: '2025-03-01',
    dateNote: '首播日',
    category: '主持',
    role: '固定主持',
    title: 'MBC《Show! 音乐中心》固定 MC 任期开始（至 2026.05.02）',
    summary: 'A-NA 自 2025 年 3 月 1 日首播起搭档金奎彬、道勋担任 MBC《Show! 音乐中心》固定 MC，主持至 2026 年 5 月 2 日生放送。',
    sources: [
      { label: 'MBC TV-People 首播 MC 切段', url: 'https://www.youtube.com/watch?v=WmJNyYRVcUs' },
      { label: 'Weverse 2026.05.02 直播公告', url: 'https://weverse.io/hearts2hearts/notice/35418' },
    ],
  },
]

export const releaseVideos: Partial<Record<string, string>> = {
  chase: 'kxUA2wwYiME',
  style: 'n7kFRxFIPrI',
  pretty: 'ufwB9Uja_wM',
  focus: 'Ur7aK4FvK-U',
  'focus-remixes': 'Txyb_mVaPyE',
  'chase-remixes': 'iD3ecwTR1so',
  rude: 'F7sGJVUrkjQ',
  'rude-jp': 'r13VjeHj8z0',
  'rude-remixes': 'EU8zYwRc9js',
  lemon: '1VqxWNwgf5Q',
  iconic: 'chl0R8C4NJ8',
  moonride: 'gNUMxMuxH20',
  'iconic-kr': 'DK_dr_n2rM4',
  candy: 'w4bU0H9DmW8',
  next: 'lu9GinsuyUQ',
}

export const releaseVideoLabels: Partial<Record<string, string>> = {
  'focus-remixes': 'DJ Seinfeld Remix MV',
  'chase-remixes': '0to Remix 音源',
  'rude-remixes': 'Silly Silky Remix MV',
  'rude-jp': '官方音频',
  candy: '官方音频',
}

export type EraMediaItem = {
  category: 'MV / 音频' | '舞台与练习室' | '制作幕后' | '特别舞台'
  title: string
  id: string
  watchReason?: string
}

export const releaseMedia: Partial<Record<string, EraMediaItem[]>> = {
  chase: [
    { category: 'MV / 音频', title: 'The Chase 官方 MV', id: 'kxUA2wwYiME' },
    { category: '舞台与练习室', title: 'The Chase Performance Video', id: 'GtPPT-qSXj8' },
    { category: '舞台与练习室', title: 'The Chase Dance Practice', id: '38bNr6gy4CE' },
    { category: '制作幕后', title: 'The Chase Recording BH2ND', id: '1QBBD4zEMbA' },
    { category: '制作幕后', title: 'The Chase MV BH2ND #1', id: 'X7a7XbHzIrk' },
    { category: '制作幕后', title: 'The Chase MV BH2ND #2', id: 'ao3-xlU1H3g' },
    { category: '制作幕后', title: 'The Chase Dance Practice BH2ND', id: 'pFsf73HNL6Q' },
  ],
  style: [
    { category: 'MV / 音频', title: 'STYLE 官方 MV', id: 'n7kFRxFIPrI' },
    { category: '舞台与练习室', title: 'STYLE Dance Practice', id: 'NLjMZJKMOIc' },
    { category: '制作幕后', title: 'STYLE Recording BH2ND', id: 'rIdaOPJbdQ8' },
    { category: '制作幕后', title: 'STYLE MV BH2ND #1', id: 'DL7UNtK-Kok' },
    { category: '制作幕后', title: 'STYLE MV BH2ND #2', id: 'IZFtAPpEk9I' },
    { category: '制作幕后', title: 'STYLE MV BH2ND #3', id: 'Fk54DzRap88' },
    { category: '制作幕后', title: 'STYLE Dance Practice BH2ND', id: 'VDNP_yS_Yr4' },
  ],
  pretty: [
    { category: 'MV / 音频', title: 'Pretty Please 官方 MV', id: 'ufwB9Uja_wM' },
    { category: '舞台与练习室', title: 'Pretty Please Dance Practice', id: 'zbrqDulNSaA' },
    { category: '制作幕后', title: 'Pretty Please MV BH2ND #1', id: 'DuaAX0i3U40' },
    { category: '制作幕后', title: 'Pretty Please MV BH2ND #2', id: 'qL69VSEeL5U' },
  ],
  focus: [
    { category: 'MV / 音频', title: 'FOCUS 官方 MV', id: 'Ur7aK4FvK-U', watchReason: '先看 MV，记住副歌旋律和手部动作，下一支就能认出它们在编舞里的位置。' },
    { category: '舞台与练习室', title: 'FOCUS Dance Practice', id: 'C9McWCeK6QA', watchReason: '用练习室的全景看八个人怎样在副歌前后换队形，并对照 MV 里的动作。' },
    { category: '制作幕后', title: 'FOCUS Recording BH2ND', id: 'XVdM_RZGnok', watchReason: '回到录音室，听同一句如何反复试唱，留意每一遍在咬字和力度上的差别。' },
    { category: '制作幕后', title: 'FOCUS MV BH2ND #1', id: 'WyeJAh9iIIY' },
    { category: '制作幕后', title: 'FOCUS MV BH2ND #2', id: 'RE89HeUXOSM' },
    { category: '制作幕后', title: 'FOCUS Dance Practice BH2ND', id: '_xqnBLjzdzQ' },
  ],
  rude: [
    { category: 'MV / 音频', title: 'RUDE! 官方 MV', id: 'F7sGJVUrkjQ' },
    { category: '舞台与练习室', title: 'RUDE! Dance Practice', id: 'RXQCY_zxz-E' },
    { category: '制作幕后', title: 'RUDE! Recording BH2ND', id: '0oRul0_3mdo' },
    { category: '制作幕后', title: 'RUDE! MV BH2ND #1', id: 'zQ-XkGm0zvI' },
    { category: '制作幕后', title: 'RUDE! MV BH2ND #2', id: 'UZ2Z1w7TRds' },
    { category: '制作幕后', title: 'RUDE! Dance Practice BH2ND', id: '-SuUEoYEDVw' },
  ],
  'rude-jp': [
    { category: 'MV / 音频', title: 'RUDE! (Japanese Ver.) 官方音频', id: 'r13VjeHj8z0' },
    { category: '特别舞台', title: 'THE FIRST TAKE · EP.692 现场版', id: '9TjRdsqm7jE' },
  ],
  lemon: [
    { category: 'MV / 音频', title: 'Lemon Tang 官方 MV', id: '1VqxWNwgf5Q' },
    { category: '舞台与练习室', title: 'Lemon Tang Dance Practice', id: 'Mp6phSXWv-U' },
    { category: '舞台与练习室', title: '15-LOVE Dance Practice（收录曲）', id: '-qQvf7517Hw' },
    { category: '制作幕后', title: 'Lemon Tang Recording BH2ND', id: 'j3a10MLj5K8' },
    { category: '制作幕后', title: 'Lemon Tang Okinawa BH2ND #1', id: 'HCwvO_FZQmk' },
    { category: '制作幕后', title: 'Lemon Tang Okinawa BH2ND #2', id: 'uXKD34jogyU' },
    { category: '制作幕后', title: 'Lemon Tang Okinawa BH2ND #3', id: 'IbFDE10n4Fg' },
    { category: '制作幕后', title: 'Lemon Tang Dance Practice BH2ND', id: '5pGqox3kRGE' },
  ],
  iconic: [
    { category: 'MV / 音频', title: 'ICONIC HEART 官方 MV', id: 'chl0R8C4NJ8' },
    { category: '特别舞台', title: 'THE FIRST TAKE · ICONIC HEART 现场版', id: '0-cBNnPZw-8' },
    { category: '舞台与练习室', title: 'ICONIC HEART Dance Practice', id: 'An0vA4ZLqkk' },
    { category: '舞台与练习室', title: '2026 MAMA Ver. Performance Practice', id: 'XKo65ZqapTU' },
    { category: '制作幕后', title: 'ICONIC HEART Recording BH2ND', id: 'n0rkfW0-IXQ' },
    { category: '制作幕后', title: 'ICONIC HEART MV BH2ND #1', id: 'yrKHe5t7c8Q' },
    { category: '制作幕后', title: 'ICONIC HEART MV BH2ND #2', id: 'UWI9YhI1ur0' },
    { category: '制作幕后', title: 'ICONIC HEART Dance Practice BH2ND', id: '_oV_9qLgmi8' },
  ],
  moonride: [
    { category: 'MV / 音频', title: 'Moonride 官方 MV', id: 'gNUMxMuxH20' },
    { category: 'MV / 音频', title: 'Moonride 官方音源', id: 'hfftbNrp_lw' },
  ],
  'iconic-kr': [
    { category: 'MV / 音频', title: 'ICONIC HEART (Korean Ver.) 官方 MV', id: 'DK_dr_n2rM4' },
  ],
  candy: [
    { category: 'MV / 音频', title: 'Candy Box Lover 官方音频', id: 'w4bU0H9DmW8' },
  ],
  next: [
    { category: 'MV / 音频', title: 'Next Chapter 官方 MV', id: 'lu9GinsuyUQ' },
    { category: 'MV / 音频', title: 'Next Chapter 官方音源', id: 'YVN8O_YKBbA' },
  ],
}

export type EraStage = {
  program: string
  videoId: EraMediaItem['id']
  highlight: { seconds: number; description: string }
} & (
  | { broadcast: { date: string; source?: Source }; uploadDate?: string }
  | { broadcast?: never; uploadDate: string }
)

export const releaseStages: Partial<Record<string, EraStage[]>> = {
  chase: [
    {
      program: 'M COUNTDOWN · 第 877 期',
      videoId: 'WK8c3dC1x78',
      broadcast: { date: '2025-02-27', source: { label: '第 877 期节目资料', url: 'https://tv.apple.com/kr/episode/episode-877/umc.cmc.75uh1494yhu6ve9c0dg6hhimg?l=en&showId=umc.cmc.513unqy7bd24b1fsh1xat907j' } },
      uploadDate: '2025-02-27',
      highlight: { seconds: 82, description: '全景里，成员在圆形花架下起舞，画面右侧停着粉色拖车。' },
    },
    {
      program: 'KBS Music Bank',
      videoId: 'VRFX3zpauzA',
      broadcast: { date: '2025-02-28' },
      uploadDate: '2025-02-28',
      highlight: { seconds: 46, description: '全景里，蓝白色街景布板分列两侧，成员在彩色 H2H 标志前变换队形。' },
    },
    {
      program: 'MBC Show! Music Core · 第 890 期',
      videoId: 'HyvJ9Pfl7_o',
      broadcast: { date: '2025-03-01', source: { label: 'MBC 第 890 期正片资料', url: 'https://playvod.imbc.com/Vod/ClipPlay?broadcastId=1000788102701100004' } },
      uploadDate: '2025-03-01',
      highlight: { seconds: 170, description: '镜头贴近前排成员，身后的粉色店面布景前垂着一束束金色亮线。' },
    },
    {
      program: 'SBS Inkigayo · 第 1258 期',
      videoId: 'HqiaTnoApwk',
      broadcast: { date: '2025-03-02', source: { label: 'SBS 第 1258 期正片资料', url: 'https://programs.sbs.co.kr/enter/gayo/clip/54768/OC474002392?div=live_end' } },
      uploadDate: '2025-03-02',
      highlight: { seconds: 4, description: '开场全景像一间粉色大厅，成员站在中间的圆形台面，后方可见拱窗布景。' },
    },
  ],
}

export const milestoneCategories = ['标志性事件', '获奖', '音源与播放', '实体成绩'] as const

export type Milestone = {
  date: string
  dateNote?: '统计截止日' | '公布日' | '榜单日期'
  category: typeof milestoneCategories[number]
  title: string
  detail: string
  sources: Source[]
  awards?: { name: string; recipient: string; date?: string }[]
}

export const milestones: Milestone[] = [
  {
    date: '2025-02-24',
    category: '标志性事件',
    title: '携带《The Chase》正式出道 & 出道 Showcase',
    detail: '在首尔 Yes24 Live Hall 举办出道粉丝 Showcase「Chase OUR Hearts」。官方粉丝名为「S2U（하츄）」。',
    sources: [
      { label: 'SM 出道活动资料', url: 'https://cdn2.smentertainment.com/wp-content/uploads/2025/02/4Q24_CEO-MessageENG_20250210_vF.pdf#page=5' },
      { label: 'Weverse 粉丝名说明', url: groupProfile.fandomSource },
    ],
  },
  {
    date: '2025-05-07',
    dateNote: '公布日',
    category: '实体成绩',
    title: '《The Chase》首周销量约 42 万张',
    detail: 'SM Entertainment 在 2025 年第一季度业绩说明会上公布，出道单曲专辑《The Chase》发行首周销量约为 42 万张。',
    sources: [{ label: 'SM 第一季度业绩说明', url: groupSource }],
  },
  {
    date: '2026-02-16',
    dateNote: '统计截止日',
    category: '获奖',
    title: '新人奖累计九项',
    detail: '截至 2026 年 2 月 16 日已累计获得九项新人奖。日本官网将这一成绩列为 2025 年出道 K-POP 艺人中的最高纪录。',
    sources: [
      { label: '日本官网荣誉资料', url: profileSource },
      { label: 'YE-ON 的 Hanteo 获奖帖', url: 'https://weverse.io/hearts2hearts/artist/3-220742494' },
      { label: '2 月 16 日统计报道', url: 'https://biz.chosun.com/en/en-entertainment/2026/02/16/FBGQSOF7CFBGDCESYEJFH4OFYI/' },
    ],
  },
  {
    date: '2026-03-09',
    dateNote: '统计截止日',
    category: '音源与播放',
    title: '《The Chase》Spotify 累计播放破亿',
    detail: '截至 3 月 9 日，出道曲《The Chase》在 Spotify 的累计播放量已突破 1 亿次。',
    sources: [
      { label: '日本官网成绩资料', url: profileSource },
      { label: '3 月 9 日数据报道', url: 'https://biz.chosun.com/en/en-entertainment/2026/03/09/DTJTPPBW6FDPVILG23T6OPA7UI/?outputType=amp' },
    ],
  },
  {
    date: '2026-04-20',
    dateNote: '公布日',
    category: '音源与播放',
    title: '《STYLE》Spotify 累计播放破亿',
    detail: '4 月 20 日的报道确认，《STYLE》在 Spotify 的累计播放量突破 1 亿次，成为组合第二首达到这一数字的歌曲。',
    sources: [
      { label: '日本官网成绩资料', url: profileSource },
      { label: '4 月 20 日数据报道', url: 'https://biz.chosun.com/en/en-entertainment/2026/04/20/RO6QQ6LVABGIJMASCAD4CN42KI/?outputType=amp' },
    ],
  },
  {
    date: '2026-04-28',
    dateNote: '公布日',
    category: '音源与播放',
    title: '《RUDE!》累计七周登顶 QQ 音乐 K-POP 周榜',
    detail: '4 月 28 日的报道已记录七周第一。日本官网也确认，歌曲在 QQ 音乐 K-POP 周榜累计七周排名第一。',
    sources: [
      { label: '日本官网榜单资料', url: profileSource },
      { label: 'YTN 4 月 28 日报道', url: 'https://star.ytn.co.kr/_sn/0117_202604280958039915' },
    ],
  },
  {
    date: '2026-05-07',
    dateNote: '统计截止日',
    category: '音源与播放',
    title: '《RUDE!》MV 播放量突破 9200 万',
    detail: '截至 5 月 7 日，日本官网记录的《RUDE!》MV 播放量已突破 9200 万次。',
    sources: [{ label: '日本官网成绩资料', url: profileSource }],
  },
  {
    date: '2026-08-03',
    category: '标志性事件',
    title: '首次出演《THE FIRST TAKE》',
    detail: '8 月 3 日首登献唱《RUDE! (Japanese Ver.)》（EP.692），8 月 24 日再度出演演绎日本出道曲《ICONIC HEART》。',
    sources: [
      { label: '《RUDE!》演出视频', url: 'https://www.youtube.com/watch?v=9TjRdsqm7jE' },
      { label: '《ICONIC HEART》演出公告', url: 'https://hearts2heartsofficial.jp/news/20260824/' },
    ],
  },
  {
    date: '2026-08-12',
    category: '标志性事件',
    title: '日本正式出道 & 开设「S2U JAPAN」官方粉丝俱乐部',
    detail: '发行首张日本实体单曲《ICONIC HEART》，并正式开启 Hearts2Hearts OFFICIAL FANCLUB「S2U JAPAN」。',
    sources: [
      { label: '日本出道单曲发行资料', url: 'https://www.universal-music.co.jp/hearts2hearts/news/2026-07-06-2/' },
      { label: 'S2U JAPAN 开设公告', url: groupProfile.fanclubSource },
    ],
  },
  {
    date: '2026-08-24',
    dateNote: '榜单日期',
    category: '实体成绩',
    title: '《ICONIC HEART》Oricon 实体单曲周榜第 2 名',
    detail: '日本出道单曲首周实体销量约 5 万张，在 8 月 24 日榜单排名第 2，统计区间为 8 月 10 日至 16 日。',
    sources: [{ label: 'Oricon 首周销量与排名', url: 'https://www.oricon.co.jp/news/2474454/full/?anc=294' }],
  },
  {
    date: '2026-11-14',
    category: '获奖',
    title: 'Melon Music Awards 2026 获得三项荣誉',
    detail: '同届获得全球影响力艺人、年度十强和全球十强三项荣誉。',
    awards: [
      { name: 'Global Impact Artist', recipient: 'Hearts2Hearts' },
      { name: 'TOP 10', recipient: 'Hearts2Hearts' },
      { name: 'Global TOP 10', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'Melon Music Awards', url: 'https://www.melon.com/en/mma/2026' },
      { label: 'A-NA 的获奖回顾', url: 'https://weverse.io/hearts2hearts/artist/1-181576872' },
    ],
  },
  {
    date: '2026-11-20',
    category: '获奖',
    title: '2026 MAMA Awards 获得两项荣誉',
    detail: '颁奖礼于 11 月 20–21 日在大阪京瓷巨蛋举行。',
    awards: [
      { name: 'Fans’ Choice Female Top 10', recipient: 'Hearts2Hearts', date: '2026-11-20' },
      { name: 'Best Song Top 10', recipient: '《RUDE!》', date: '2026-11-21' },
    ],
    sources: [
      { label: 'YE-ON 的获奖回顾', url: 'https://weverse.io/hearts2hearts/artist/1-181685131' },
      { label: 'MAMA 获奖者视频', url: 'https://www.youtube.com/watch?v=HWdN-97shro' },
      { label: 'CJ ENM 两日获奖名单', url: 'https://cjnews.cj.net/2026-mama-awards-%EC%B4%9D%EC%A0%95%EB%A6%AC-%EC%98%AC%ED%95%B4%EC%9D%98-%EA%B0%80%EC%88%98-bts%C2%B7%EC%98%AC%ED%95%B4%EC%9D%98-%EB%85%B8%EB%9E%98-cortis%E2%80%A6%ED%99%94%EC%A0%9C%EC%9D%98-%EB%AC%B4%EB%8C%80%EB%B6%80%ED%84%B0-%EC%88%98%EC%83%81-%EA%B2%B0%EA%B3%BC%EA%B9%8C%EC%A7%80/' },
    ],
  },
  {
    date: '2026-11-22',
    category: '标志性事件',
    title: '首次日本粉丝活动《READY! S2U》',
    detail: '11 月 22 日及 23 日在东京有明竞技场（Ariake Arena）举行组合首场日本粉丝活动。',
    sources: [
      { label: '活动日期及场地', url: 'https://hearts2heartsofficial.jp/news/2026081203/' },
      { label: 'IAN 的活动回顾', url: 'https://weverse.io/hearts2hearts/artist/1-181762534' },
    ],
  },
  ...additionalMilestones,
]

export type VarietyEpisodeHighlight = {
  label: string
  seconds: number
}

export type VarietyEpisode = {
  label: string
  videoId: string
  date: string
  originalTitle?: string
  summary?: string
  highlights?: VarietyEpisodeHighlight[]
}

export type VarietySeries = {
  id: string
  title: string
  subtitle: string
  description: string
  playlistId: string
  episodes: VarietyEpisode[]
}

export const varietySeries: VarietySeries[] = [
  {
    id: 'twothree-h2h',
    title: '둘셋하투하 (Two-Three H2H)',
    subtitle: '2026 团体综艺系列 · 公开正片 EP.0–EP.9',
    description: '充满欢笑与胜负欲的团体自制综艺：从改版命名会议出发，经历突袭两天一夜旅行、超能力名牌追击、神明品格考验与爆笑女高教室特辑。',
    playlistId: 'PLHhitGId-8_96Mutvd_sIurOZ9ueBrL-3',
    episodes: [
      {
        label: 'EP.9 · 教室大骚动：水果大福接力与木头人',
        originalTitle: '떡이 왜 이렇게 커? 🗣️야 너나 잘해!!! 우당탕탕 교실 대소동! 릴레이 과일 찹쌀떡 & 무궁화꽃이 피었습니다 🏫수능 특집🏫 대환장 배꼽빠지高 | 둘셋하투하 EP.9',
        videoId: 'pw83vg3mW-4',
        date: '2026-11-30',
        summary: '《笑破肚皮女高》高考特辑下篇：午休汉堡聚餐之后，八人流水线接力为考生手工制作水果糯米糍，再移步操场狂玩木头人。',
        highlights: [
          { label: '05:11 第四节课：八人接力制作水果糯米糍', seconds: 311 },
          { label: '18:20 户外大课间“木槿花开了”搞怪定格大战', seconds: 1100 },
        ],
      },
      {
        label: 'EP.8 · 高考特辑：课堂猜谜与偷吃零食',
        originalTitle: '이안이 혓바닥이 왜…그래?👅 충격! 수업 중 몰래 두쫀 먹는 학생들이 있다? 나를 맞혀봐부터 선생님 몰래 간식 먹기까지! 🏫수능 특집🏫 대환장 배꼽빠지高 | 둘셋하투하 EP.8',
        videoId: 'Dl23K3PGiI4',
        date: '2026-11-23',
        summary: '《笑破肚皮女高》高考特辑上篇：迎来转学生 STELLA 的班级开展“猜猜我”趣事问答，并在特邀老师银赫课堂上挑战秘密任务。',
        highlights: [
          { label: '11:05 第二节课“猜猜我”童年与练习生趣事爆料', seconds: 665 },
          { label: '25:20 特邀老师银赫登场，开启秘密换座与偷吃任务', seconds: 1520 },
        ],
      },
      {
        label: 'EP.7 · 哈里斯罗马神话下篇：饿肚子诸神的义气分食战',
        originalTitle: '나 이러면 다 먹어 진짜!!! 절제력 0 배신력 100 배고픈 신들의 처절한 의리 게임🍴하리스로마신화🏹 | 둘셋하투하 EP.7',
        videoId: 'CjQkg-CQGKY',
        date: '2026-10-19',
        summary: '《하리스로마신화》完结篇：诸神迎来终极“节制力”考验，按抽签座号依次传盘分食全套大餐，诱惑与义气正面交锋。',
        highlights: [
          { label: '03:18 第一轮抢座定序：美食义气游戏开启', seconds: 198 },
          { label: '13:07 蛤蜊意面登场：传盘克制力拉扯', seconds: 787 },
        ],
      },
      {
        label: 'EP.6 · 哈里斯罗马神话上篇：众神登场与预知对决',
        originalTitle: '오디세이를 이을 새로운 신화🏛️ 누가 가장 아름다운 신이지?! ˗ˏˋ 숭프로디테 등장ˎˊ˗ 하리스로마신화🏹 | 둘셋하투하 EP.6',
        videoId: 's6V262NBfhg',
        date: '2026-10-12',
        summary: '《하리스로마신화》上篇：八位成员化身神话诸神华丽登场，接连挑战“看封面猜剧情”预知力与脑洞平衡博弈辩论。',
        highlights: [
          { label: '06:08 神话角色入场与花式情景剧互夸', seconds: 368 },
          { label: '20:03 第二项“众神的判断力”平衡博弈辩论', seconds: 1203 },
        ],
      },
      {
        label: 'EP.5 · 超能力名牌追击赛下篇：背叛与终局反转',
        originalTitle: '나 절대 안 뜯길 거야↗!!! 절대 안 죽어!!! 이름표 뜯다 머리채 뜯긴(?) 썰 푼다😱 배신이 난무하는 초능력 레이스! ICONIC POWER RACE🔮 | 둘셋하투하 EP.5',
        videoId: 'n2dxWmAuhbM',
        date: '2026-09-02',
        summary: '《ICONIC POWER RACE》完结篇：能力掠夺与猴猴护卫“倒戈”接连上演，成员们在反转与追逐中角逐最强超能力者。',
        highlights: [
          { label: '00:26 A-NA 与猴猴军团开局混战', seconds: 26 },
          { label: '28:46 猴猴军团倒戈与自动警卫反转', seconds: 1726 },
        ],
      },
      {
        label: 'EP.4 · 超能力名牌追击赛上篇：结盟与心理战',
        originalTitle: '시간을 거스르는 자!!! 김종국 선배님처럼 다 뜯어버리는 거죠😏 과연 최강의 초능력자는?! ICONIC POWER RACE🔮 | 둘셋하투하 EP.4',
        videoId: 'J3jGBOMU7oU',
        date: '2026-08-26',
        summary: '《ICONIC POWER RACE》上篇：八位成员在楼内搜寻各自隐藏超能力并缔结真假同盟，展开充满试探的撕名牌心理战。',
        highlights: [
          { label: '02:56 A-NA 激活“猴猴军团”护卫', seconds: 176 },
          { label: '12:10 双重姓名线索与跨楼层试探', seconds: 730 },
        ],
      },
      {
        label: 'EP.3 · 通宵旅行第二天：早午餐、院子游戏与吃播',
        originalTitle: '다들 놀랄 수도 있어 내 배 보면😱 밥 먹다 말고 전국 올챙이배 대회(?) 둘째 날 야외 활동&먹방🍽️ 밤새놀자탱🍋 | 둘셋하투하 EP.3',
        videoId: '9iz0o7qiRX4',
        date: '2026-07-01',
        summary: '《밤새놀자탱》通宵旅行完结篇：一觉睡到中午后的悠闲早午餐、庭院羽毛球对战，以及热热闹闹的第二天吃播收尾。',
        highlights: [
          { label: '22:02 庭院羽毛球双打混战', seconds: 1322 },
          { label: '34:42 吃播聊出“全国蝌蚪肚大赛”与酒店趣事', seconds: 2082 },
        ],
      },
      {
        label: 'EP.2 · 凌晨练歌房狂欢与深夜 Girls Talk',
        originalTitle: '이게 진짜 미라클 모닝? 충격 밤새서 노는 소녀들 실존☀️ 새벽 광기와 함께한 노래방&걸스토크💬 밤새놀자탱🍋 | 둘셋하투하 EP.2',
        videoId: 'M3bXQeTZOmI',
        date: '2026-06-24',
        summary: '《밤새놀자탱》通宵旅行中篇：宵夜大餐之后开启熄灯凌晨练歌房接力，随后在深夜深聊练习生回忆与团队羁绊。',
        highlights: [
          { label: '03:20 熄灯凌晨练歌房舞台开唱', seconds: 200 },
          { label: '12:31 凌晨走心问答：练习生时期与出道心境', seconds: 751 },
        ],
      },
      {
        label: 'EP.1 · 突袭两天一夜旅行！밤새놀자탱',
        originalTitle: '아니 어디 가는 거예요? ˗ˏˋ대충격ˎˊ˗ 미치게 놀 준비 되셨습니끄아아악📣 1박 2일 깜짝 올나잇 여행! 밤새놀자탱🍋 | 둘셋하투하 EP.1',
        videoId: 'E9aYK1-8m04',
        date: '2026-06-17',
        summary: '《밤새놀자탱》通宵旅行上篇：结束 5 月 30 日 MEGA 演唱会后成员们被假通告“拐”上巴士，在民宿通过游戏保卫宵夜菜单。',
        highlights: [
          { label: '07:52 大巴突袭揭晓两天一夜通宵企划', seconds: 472 },
          { label: '15:45 民宿宵夜菜单保卫战正式打响', seconds: 945 },
        ],
      },
      {
        label: 'EP.0 · 改版命名会议：是女团吗？猜猜看吧',
        originalTitle: '걸그룹 맞을까요? 아닐까요? 맞혀 봐~🎶 새 단장 기념! 얼렁뚱땅 개편 회의 | 둘셋하투하 EP.0',
        videoId: 'VWUfiEFptYY',
        date: '2026-06-13',
        summary: '《Hearts Chase》正式更名为《둘셋하투하》的改版筹备会议，成员们轮番提案新节目名并即兴录制开场口播歌。',
        highlights: [
          { label: '08:09 提案定名“二三 Hearts2Hearts”', seconds: 489 },
          { label: '14:56 即兴创作并试唱开场口播歌', seconds: 896 },
        ],
      },
    ],
  },
  {
    id: 'hearts-chase',
    title: 'Hearts Chase',
    subtitle: '招牌追击/任务团综',
    description: 'Hearts2Hearts 的经典任务挑战系列，充满规则反转与成员间互相斗智斗勇的趣味瞬间。',
    playlistId: 'PLHhitGId-8_-qN8hVnfORFmmanYP3jSkB',
    episodes: [
      { label: 'EP.20 · 樱花树下的私房钱争夺战', videoId: 'Kj89aHCOcCg', date: '2026-05-11' },
      { label: 'EP.19 · 樱花树下的热闹乡村大家庭', videoId: 'j5hBm_UqBj8', date: '2026-05-04' },
      { label: 'EP.18 · RUNNING DEAD：僵尸世界求生与超级抗体', videoId: 'w4XGopRkWvw', date: '2026-04-13' },
      { label: 'EP.17 · RUNNING DEAD：追捕游戏遇上僵尸危机', videoId: 'sPlnx4uPHus', date: '2026-04-06' },
      { label: 'EP.16 · Hearts 汗蒸房：搞笑游戏大混战', videoId: 'rQjzc2FMov4', date: '2026-03-02' },
      { label: 'EP.15 · 全队同进退的团队生存赛', videoId: 'DWOu-xB7L9E', date: '2026-02-16' },
      { label: 'EP.14 · 黑白甜点师的杯子蛋糕对决', videoId: 'bXSTgYC5dUY', date: '2026-02-09' },
      { label: 'EP.13 · 别回头！尖叫不断的恐怖体验', videoId: 'qhnA7u2ezFs', date: '2025-12-29' },
      { label: 'EP.12 · 决定假日命运的 Hearts 桌游', videoId: '5eOPxCQyQs8', date: '2025-12-22' },
      { label: 'EP.11 · 忍不住落泪的深夜谈心', videoId: 'JWfsMjcu8tY', date: '2025-10-18' },
      { label: 'EP.10 · 团队任务与水边打水漂', videoId: 'rEDEHZptdss', date: '2025-10-12' },
      { label: 'EP.9 · Hearts Night：无用礼物与黑手党游戏', videoId: 'Nj3fIE_omak', date: '2025-10-05' },
      { label: 'EP.8 · 书堂里的外向挑战与儿童咖啡馆的内向挑战', videoId: 'HbtWL92U6Sk', date: '2025-09-19' },
      { label: 'EP.7 · MBTI 互换：当外向和内向成员交换一天', videoId: 'C3IR6P79ARQ', date: '2025-09-12' },
      { label: 'EP.6 · 爱宝乐园游乐设施挑战', videoId: 'xoNtDcDCnjI', date: '2025-05-20' },
      { label: 'EP.5 · 爱宝乐园春日野餐', videoId: 'cUf-j5Nv_IM', date: '2025-05-13' },
      { label: 'EP.4 · 混乱的铁人三项', videoId: 'IwFb9c9h3S0', date: '2025-04-14' },
      { label: 'EP.3 · 一整天玩游戏', videoId: '61AiPWA50aM', date: '2025-04-07' },
      { label: 'EP.2 · 音乐猜题、名画修复与绘画接力', videoId: '40gbowq0sD4', date: '2025-03-14' },
      { label: 'EP.1 · Hearts 博物馆开张：作品介绍与点评', videoId: 'Ay7nG31ayEM', date: '2025-03-04' },
    ],
  },
  {
    id: 'crunchy-hearts',
    title: 'Crunchy Hearts',
    subtitle: 'Reaction · 游戏 · 特别企划',
    description: '收录 MV Commentary 反应、MC 特辑与成员趣味对决的轻量自制企划。',
    playlistId: 'PLHhitGId-8_97cfBuqzBvk7GcQmnj8nGk',
    episodes: [
      { label: '特别篇 · 第一届保龄球赛：日本便利店赌约', videoId: 'yKsGhsb97u4', date: '2026-11-11' },
      { label: '特别篇 · 随机火锅挑战', videoId: 'Pz6FZsw7uUc', date: '2026-09-28' },
      { label: 'EP.15 · A-NA 的《Show! 音乐中心》MC 特辑', videoId: '-Dpgd6qQgi0', date: '2026-06-05' },
      { label: 'EP.14 · 汉江约会：骑单车、吃拉面', videoId: 'wuKGMvim5JQ', date: '2026-02-06' },
      { label: 'EP.13 · 去看猫咪：流浪猫志愿活动', videoId: 'ch7R_yRmvrA', date: '2026-02-04' },
      { label: 'EP.12 · 《换乘恋爱》话题：五年和一周一样吗？', videoId: 'guYf1xXl-4I', date: '2026-02-02' },
      { label: 'EP.11 · 庆祝二十岁：深夜网吧', videoId: 'QhickM0cQes', date: '2026-01-29' },
      { label: 'EP.10 · 一起看《FOCUS》MV', videoId: '4sNQ7h86FN0', date: '2025-10-23' },
      { label: 'EP.9 · 在酒店房间怎么玩？', videoId: '9FrXleUWoSY', date: '2025-10-03' },
      { label: 'EP.8 · A-NA、YE-ON 的抹茶甜点试吃', videoId: 'EnO-Tmu43TI', date: '2025-09-03' },
      { label: 'EP.7 · CARMEN、JUUN 的钥匙扣制作与开箱', videoId: 'WzQhCPyi-Kc', date: '2025-08-27' },
      { label: 'EP.6 · JIWOO、STELLA 的草莓奶油蛋糕试吃', videoId: '6tuqbGsyswI', date: '2025-08-20' },
      { label: 'EP.5 · YUHA、IAN 的史莱姆与捏捏乐 ASMR', videoId: 'chGbnVaOtU4', date: '2025-08-13' },
      { label: 'EP.4 · 一起看《STYLE》MV', videoId: 'qYoa9m8iL-Y', date: '2025-06-21' },
      { label: 'EP.3 · CARMEN 的阳光之旅', videoId: 'p6usOMIf8zg', date: '2025-05-30' },
      { label: 'EP.2 · 曲奇惊喜礼物', videoId: 'gP1M5Rekf-8', date: '2025-03-12' },
      { label: 'EP.1 · 一起看《The Chase》MV', videoId: 'iHNHdNlSWxA', date: '2025-02-27' },
    ],
  },
  {
    id: 's2cret-diary',
    title: 'S2cret Diary',
    subtitle: '旅行日记与成员随拍',
    description: '记录巡演、海外出差与小憩时光里的真实对话与城市漫步。',
    playlistId: 'PLHhitGId-8_8qk290cECozARss-80la1H',
    episodes: [
      { label: 'EP.11 · 香港夜游：景观晚餐与摩天轮', videoId: 'kmg3SEosPAs', date: '2026-10-30' },
      { label: 'EP.10 · 香港酒店房间参观与第一次喝下午茶', videoId: 'JMp29HQI-rM', date: '2026-10-24' },
      { label: 'EP.9 · 圣诞市集、神秘圣诞老人和初次过节的回忆', videoId: 'mkDdVFm7iI4', date: '2025-12-24' },
      { label: 'EP.8 · 澳门路环一日：葡挞、奶茶与晚餐', videoId: 'hgbFhkIUTWU', date: '2025-11-17' },
      { label: 'EP.7 · 东京初尝文字烧与宝可梦中心', videoId: 'Xr1rwMKLe7A', date: '2025-09-06' },
      { label: 'EP.6 · 漫画咖啡馆：吃播与桌游', videoId: '5QCROPtkBOI', date: '2025-08-10' },
      { label: 'EP.5 · 第一次出国去日本', videoId: '35F3BiQCutU', date: '2025-05-27' },
      { label: 'EP.4 · 和好朋友拍照留念', videoId: 'eirKgqco2ig', date: '2025-05-02' },
      { label: 'EP.3 · 亲手制作好友戒指', videoId: 'fSL6odGvdcE', date: '2025-04-24' },
      { label: 'EP.2 · 漫步济州夜海与挑选室友', videoId: 'DKV6oCq0aac', date: '2025-03-07' },
      { label: 'EP.1 · 为第一次济州岛旅行做准备', videoId: 'R6Wz7CSLxTc', date: '2025-02-28' },
      { label: 'EP.0 · 《我们的秘密影像日记》序篇', videoId: 'DuhqlOQjTAI', date: '2025-02-25' },
    ],
  },
  {
    id: 'holiday-vlog-2026',
    title: '2026 Holiday Vlog',
    subtitle: '成员个人假期 Vlog',
    description: '成员用自己的镜头记录休假日常、美食打卡与家庭旅行。',
    playlistId: 'PLHhitGId-8_8TW3vys4E3FzvSv_9MdzBZ',
    episodes: [
      { label: 'YE-ON EP.2 · 和妈妈去济州岛旅行', videoId: '7bkcfXCRLrY', date: '2026-11-25' },
      { label: 'JUUN EP.2 · 从济州到江原道的吃播（A-NA、YE-ON 出镜）', videoId: 'QkglQRtsXCE', date: '2026-11-21' },
      { label: '特别篇 · 团体休假 SETLOG：行李分享、捏捏乐与深夜聊天', videoId: 'r8dz803XitI', date: '2026-09-18' },
      { label: 'JUUN（CARMEN 出镜）· 家庭旅行、春川辣炒鸡与江陵海边', videoId: 'sw9LHzw8WRM', date: '2026-04-08' },
      { label: 'IAN · 回家参观房间与家人度假', videoId: 'x7aqs0kFNpM', date: '2026-04-03' },
      { label: 'YE-ON · 回家吃小麦面、和爸爸打保龄球', videoId: 'fDwdwt3vC2k', date: '2026-03-30' },
      { label: 'STELLA · 大阪假期：螃蟹涮锅与环球影城', videoId: 'RE0k_4Ip_ns', date: '2026-03-25' },
    ],
  },
  {
    id: 'holiday-vlog-2025',
    title: '2025 Holiday Vlogs',
    subtitle: '出道首年假期记录',
    description: '出道第一年成员们在连假期间居家休息、撸猫与陪伴家人的温馨记录。',
    playlistId: 'PLHhitGId-8__gcNOZQPcYfNveOb81iq32',
    episodes: [
      { label: 'YUHA、STELLA、A-NA、YE-ON · 居家连假、猫咪与家人相聚', videoId: 'CL4UlVw4kGE', date: '2025-12-07' },
      { label: 'CARMEN · 巴厘岛假期：印尼美食、海滩与迷你马', videoId: 'E4eggaqtjr8', date: '2025-11-30' },
      { label: 'JIWOO · 关岛家庭旅行：浮潜、逛街和吃虾', videoId: 'O130JxSAJcE', date: '2025-11-23' },
    ],
  },
  {
    id: 'daily-bh2nd',
    title: 'Daily BH2ND',
    subtitle: '海外舞台与行程花絮',
    description: '音乐节、游戏锦标赛等海内外特别日程的后台记录。',
    playlistId: 'PLHhitGId-8_8Nad5Dc8ManzhEKDkRuocT',
    episodes: [
      { label: '雅加达与泰国 RoV T-POP 锦标赛幕后', videoId: 'uyHkwnkTVwU', date: '2026-11-27' },
      { label: '《ICONIC HEART》日本宣传幕后 #4', videoId: 'NIVIoNmurJs', date: '2026-11-16' },
      { label: '《ICONIC HEART》日本宣传幕后 #3', videoId: 'OSs7tSLzIRY', date: '2026-11-13' },
      { label: '《ICONIC HEART》打歌幕后', videoId: '644Cy2a1apA', date: '2026-11-09' },
      { label: '2027 年度问候套装拍摄幕后', videoId: 'kimbXiJZSzc', date: '2026-10-15' },
      { label: '2026 KM Chart Awards 与 K-WORLD DREAM AWARDS 幕后', videoId: 'YkSmzyw2V7w', date: '2026-10-09' },
      { label: '2026 TMElive 国际音乐大赏幕后', videoId: 'oHo5QbqTEgI', date: '2026-10-04' },
      { label: '《ICONIC HEART》日本宣传幕后 #2：东京巨蛋开球活动', videoId: 'Lh2_HZSj8vs', date: '2026-10-01' },
      { label: '《ICONIC HEART》日本宣传幕后 #1', videoId: 'FQmWuyL3vSk', date: '2026-09-23' },
      { label: '《15-LOVE》打歌幕后', videoId: 'oVMQTIUI_2c', date: '2026-09-14' },
      { label: '2026 SBS 夏日歌谣大战幕后', videoId: 'XdiMWTyev0k', date: '2026-09-04' },
      { label: '2026 首尔歌谣大赏幕后', videoId: 'zJxPNNxnI6I', date: '2026-08-10' },
      { label: '《Lemon Tang》打歌幕后 #2', videoId: 'mgiO2BAng-s', date: '2026-07-31' },
      { label: '巴黎 K-EXPO《人气歌谣》幕后', videoId: 'TnromeW-yBw', date: '2026-07-27' },
      { label: '《Lemon Tang》打歌幕后 #1', videoId: '3Dq4de1J6MA', date: '2026-07-23' },
      { label: '《Lemon Tang》官方快闪与 MUSINSA 联名快闪幕后', videoId: '9ZAdhZosHEo', date: '2026-07-10' },
      { label: '《Lemon Tang》舞蹈挑战拍摄幕后', videoId: 'XuF2l1-1bmQ', date: '2026-07-08' },
      { label: '2026 ASEA 亚洲明星娱乐大奖幕后', videoId: 'bOYjVrHpTN4', date: '2026-06-10' },
      { label: '2026 WIEA 微博国际娱乐盛典幕后', videoId: 'AQMnmqiQG28', date: '2026-06-02' },
      { label: '东京行程幕后 #1', videoId: '8kjGctEsPLw', date: '2026-05-29' },
      { label: '美国行程幕后 #3：洛杉矶', videoId: 'LZZ6cV8PdWg', date: '2026-05-14' },
      { label: '2026《HEARTS 2 HOUSE》雅加达见面会幕后', videoId: 'FixMQXZWzuw', date: '2026-05-08' },
      { label: '美国行程幕后 #2：洛杉矶', videoId: '2H4rMbgBfAY', date: '2026-05-01' },
      { label: '美国行程幕后 #1：纽约时代广场', videoId: '6ow4_WUGUpw', date: '2026-04-28' },
      { label: '上海签售会幕后', videoId: 'Q2_3r4HseN0', date: '2026-04-21' },
      { label: '2026《HEARTS 2 HOUSE》首尔见面会幕后', videoId: 'fyNZx1g0cnI', date: '2026-04-18' },
      { label: '见面会 VCR 与《Electric Shock》编舞练习幕后', videoId: '-wPMTvc1o10', date: '2026-04-10' },
      { label: '《RUDE!》打歌幕后 #2', videoId: 'Y-p6I1ZEN3M', date: '2026-04-01' },
      { label: '《RUDE!》打歌幕后 #1', videoId: 'UT-x2ImpDF0', date: '2026-03-27' },
      { label: 'SMTOWN LIVE 2025–26 曼谷站与出道一周年活动幕后', videoId: '8JJ-xohpNJQ', date: '2026-03-23' },
      { label: 'SMTOWN LIVE 2025–26 福冈站幕后', videoId: 'ajX2KXe4uIY', date: '2026-02-25' },
      { label: '2025 MBC 歌谣大祭典幕后 #2', videoId: 'TVJ474K1Wpk', date: '2026-01-25' },
      { label: '2025 MBC 歌谣大祭典幕后 #1', videoId: '_Lx7isLHT5g', date: '2026-01-21' },
      { label: '2025 SBS 歌谣大战幕后', videoId: 'd5rwUz_SOM8', date: '2026-01-16' },
      { label: '2025 Melon 音乐奖幕后', videoId: 'KSARBfbflV4', date: '2026-01-13' },
      { label: '日本签售会幕后', videoId: 'uxkJL3ZWjlw', date: '2026-01-09' },
      { label: '2025 Music Bank 日本全球庆典幕后', videoId: 'Wvd4GTugNtE', date: '2026-01-05' },
      { label: '2025 MAMA Awards 幕后', videoId: 'kKVrzt2ELPs', date: '2026-01-03' },
      { label: '《FOCUS》发行展示会幕后', videoId: 'soTavjj85Iw', date: '2025-12-19' },
      { label: '2026《HEARTS 2 HOUSE》见面会海报拍摄幕后', videoId: '33CNBk7ZOs4', date: '2025-12-15' },
      { label: '2025 韩国大音乐奖（KGMA）幕后', videoId: '-SmKQwHGTXc', date: '2025-12-10' },
      { label: '《FOCUS》打歌幕后 #2', videoId: 'XUbdua2mS1k', date: '2025-12-04' },
      { label: '《FOCUS》打歌幕后 #1', videoId: 'JJwiWgmraoA', date: '2025-11-27' },
      { label: '2025 大学庆典巡演幕后', videoId: 'agnZiB74OYc', date: '2025-11-07' },
      { label: '《Pretty Please》打歌幕后', videoId: 'Nc6vB6u49go', date: '2025-10-31' },
      { label: '2026 年度问候套装拍摄幕后', videoId: 'FVFDNBtwOsE', date: '2025-10-19' },
      { label: '2025 The Fact 音乐奖澳门场幕后', videoId: '41tLl4MNnhk', date: '2025-10-15' },
      { label: '2025 偶像运动会练习幕后', videoId: 'QAeJNsSUfpY', date: '2025-10-10' },
      { label: '雅加达 LaLaLa 音乐节幕后', videoId: 'ey7ZzAmPbGw', date: '2025-09-22' },
      { label: '2025 TMElive 国际音乐大赏幕后', videoId: 'ZwK1OufACPQ', date: '2025-09-16' },
      { label: '2025 K-WORLD DREAM AWARDS 幕后', videoId: 'OHmGph3m0Tg', date: '2025-09-09' },
      { label: 'SMTOWN LIVE 2025 东京站幕后', videoId: 'ipZOodMIJhY', date: '2025-08-31' },
      { label: '2025 SBS 夏日歌谣大战幕后', videoId: 'ff-tkJoPWiA', date: '2025-08-17' },
      { label: '《Show! 音乐中心》日本场幕后', videoId: 'GiZWzTW5U4c', date: '2025-08-07' },
      { label: '2025 ASEA 亚洲明星娱乐大奖与首尔歌谣大赏幕后', videoId: 'CHDGyxjPWrQ', date: '2025-08-01' },
      { label: 'SMTOWN LIVE 2025 伦敦站幕后', videoId: '6eRH6GVFR9s', date: '2025-07-28' },
      { label: 'yomamte 酸奶冰品广告拍摄幕后', videoId: '5OPWRrd44L8', date: '2025-07-22' },
      { label: 'JIWOO、IAN 为 LG 双子队开球幕后', videoId: '4Q3_SBFUlWM', date: '2025-07-18' },
      { label: '《STYLE》打歌幕后', videoId: 'XGUkgN_4VCo', date: '2025-07-15' },
      { label: 'WANGO TANGO 音乐节与 SMTOWN LIVE 2025 洛杉矶站幕后', videoId: '0o3keLdw-lY', date: '2025-06-19' },
      { label: '墨西哥休息日与 SMTOWN LIVE 2025 墨西哥站幕后', videoId: 'rpNi6lQeWNs', date: '2025-06-13' },
      { label: 'Rakuten GirlsAward 2025 春夏时装活动幕后', videoId: 'snpkSKVNdeM', date: '2025-06-09' },
      { label: '首尔春季庆典幕后', videoId: 'wXXk4dACCrw', date: '2025-06-05' },
      { label: '首次印尼行程：雅加达幕后', videoId: 'v_StHwY2E_M', date: '2025-05-23' },
      { label: '上海行程幕后', videoId: '73xF273Ew1c', date: '2025-05-16' },
      { label: '釜山、大邱、光州、大田签售会幕后', videoId: 'zVIrnx9Jy-k', date: '2025-05-08' },
      { label: '出道展示会幕后', videoId: 'F-qx8VX25Wk', date: '2025-04-28' },
      { label: '《The Chase》打歌幕后 #2', videoId: 'UzotXp59tbY', date: '2025-04-21' },
      { label: '《The Chase》打歌幕后 #1', videoId: 'C-AEpv4hw20', date: '2025-04-17' },
      { label: 'MEGA MGC COFFEE 广告拍摄幕后', videoId: 'fSC4oEjOFn4', date: '2025-04-03' },
      { label: 'MUSINSA 画报拍摄幕后', videoId: 'X8MNYapJmro', date: '2025-03-28' },
      { label: 'DAZED 画报拍摄幕后', videoId: 'iPK-Oaqmd8E', date: '2025-03-24' },
    ],
  },
  {
    id: 'production-bh2nd',
    title: 'Production BH2ND',
    subtitle: 'MV · 录音 · 练习室制作全记录',
    description: '汇集各次回归的录音室花絮、MV 拍摄现场与编舞练习幕后。',
    playlistId: 'PLHhitGId-8_8WSp0-1ZRQOPTEmrzYP1l7',
    episodes: [
      { label: '《Next Chapter》MV 拍摄幕后', videoId: 'yRwImzwPuuA', date: '2026-11-19' },
      { label: '《Moonride》MV 拍摄幕后', videoId: 'vSjsCvEAb0M', date: '2026-10-27' },
      { label: '《15-LOVE》编舞练习幕后', videoId: 'TqM3S42Ya-M', date: '2026-09-10' },
      { label: '《ICONIC HEART》专辑封套拍摄幕后', videoId: 'nZ0M4271nIM', date: '2026-09-06' },
      { label: '《ICONIC HEART》MV 拍摄幕后 #2', videoId: 'UWI9YhI1ur0', date: '2026-08-24' },
      { label: '《ICONIC HEART》录音幕后', videoId: 'n0rkfW0-IXQ', date: '2026-08-20' },
      { label: '《ICONIC HEART》MV 拍摄幕后 #1', videoId: 'yrKHe5t7c8Q', date: '2026-08-16' },
      { label: '《ICONIC HEART》编舞练习幕后', videoId: '_oV_9qLgmi8', date: '2026-08-13' },
      { label: '《Lemon Tang》专辑封套与预告片拍摄幕后', videoId: 'SJFnAQf8-D4', date: '2026-08-07' },
      { label: '《Lemon Tang》冲绳幕后 #3', videoId: 'IbFDE10n4Fg', date: '2026-07-20' },
      { label: '《Lemon Tang》冲绳幕后 #2', videoId: 'uXKD34jogyU', date: '2026-07-17' },
      { label: '《Lemon Tang》冲绳幕后 #1', videoId: 'HCwvO_FZQmk', date: '2026-07-13' },
      { label: '《Lemon Tang》录音幕后', videoId: 'j3a10MLj5K8', date: '2026-07-05' },
      { label: '《Lemon Tang》编舞练习幕后', videoId: '5pGqox3kRGE', date: '2026-06-27' },
      { label: '《RUDE!》预告片拍摄幕后', videoId: 'tjSPledGrnU', date: '2026-03-19' },
      { label: '《RUDE!》单曲封套拍摄幕后', videoId: 'I_E7r7aVdpM', date: '2026-03-16' },
      { label: '《RUDE!》MV 拍摄幕后 #2', videoId: 'UZ2Z1w7TRds', date: '2026-03-13' },
      { label: '《RUDE!》MV 拍摄幕后 #1', videoId: 'zQ-XkGm0zvI', date: '2026-03-06' },
      { label: '《RUDE!》录音幕后', videoId: '0oRul0_3mdo', date: '2026-03-04' },
      { label: '《RUDE!》编舞练习幕后', videoId: '-SuUEoYEDVw', date: '2026-02-27' },
      { label: '《FOCUS》概念短片拍摄幕后', videoId: 'u8U1OSW5acA', date: '2025-11-20' },
      { label: '《FOCUS》预告片拍摄幕后', videoId: 'larrvLIMWDk', date: '2025-11-13' },
      { label: '《FOCUS》专辑封套拍摄幕后', videoId: 'ITmv7JLimQI', date: '2025-11-09' },
      { label: '《FOCUS》编舞练习幕后', videoId: '_xqnBLjzdzQ', date: '2025-11-05' },
      { label: '《FOCUS》录音幕后', videoId: 'XVdM_RZGnok', date: '2025-11-03' },
      { label: '《FOCUS》MV 拍摄幕后 #2', videoId: 'RE89HeUXOSM', date: '2025-10-28' },
      { label: '《FOCUS》MV 拍摄幕后 #1', videoId: 'WyeJAh9iIIY', date: '2025-10-26' },
      { label: '《Pretty Please》MV 拍摄幕后 #2', videoId: 'qL69VSEeL5U', date: '2025-10-01' },
      { label: '《Pretty Please》MV 拍摄幕后 #1', videoId: 'DuaAX0i3U40', date: '2025-09-26' },
      { label: '《STYLE》编舞练习幕后', videoId: 'VDNP_yS_Yr4', date: '2025-07-11' },
      { label: '《STYLE》录音幕后', videoId: 'rIdaOPJbdQ8', date: '2025-07-08' },
      { label: '《STYLE》MV 拍摄幕后 #3', videoId: 'Fk54DzRap88', date: '2025-07-04' },
      { label: '《STYLE》MV 拍摄幕后 #2', videoId: 'IZFtAPpEk9I', date: '2025-07-01' },
      { label: '《STYLE》MV 拍摄幕后 #1', videoId: 'DL7UNtK-Kok', date: '2025-06-28' },
      { label: '《STYLE》单曲封套拍摄幕后', videoId: '_jQo1JKg5gk', date: '2025-06-24' },
      { label: '《Butterflies》MV 拍摄幕后', videoId: 'dFKIabiefsY', date: '2025-04-12' },
      { label: '《The Chase》录音幕后', videoId: '1QBBD4zEMbA', date: '2025-03-31' },
      { label: '《The Chase》编舞练习幕后', videoId: 'pFsf73HNL6Q', date: '2025-03-26' },
      { label: '《The Chase》单曲封套拍摄幕后', videoId: '3VxvujFYxek', date: '2025-03-21' },
      { label: '《The Chase》MV 拍摄幕后 #2', videoId: 'ao3-xlU1H3g', date: '2025-03-19' },
      { label: '《The Chase》MV 拍摄幕后 #1', videoId: 'X7a7XbHzIrk', date: '2025-03-17' },
      { label: '出道预告片拍摄幕后', videoId: '0TowNuWl3Ck', date: '2025-03-03' },
    ],
  },
]

export type ProductionNoteEvidenceKind = '当事人亲述' | '画面可见'

export type ProductionNotePoint = {
  kind: ProductionNoteEvidenceKind
  speaker?: string
  text: string
  sources: readonly Source[]
}

export type ProductionNoteSection = {
  id: string
  title: string
  subtitle: string
  points: readonly ProductionNotePoint[]
}

export type ComebackProductionNote = {
  title: string
  lead: string
  sections: readonly ProductionNoteSection[]
}

export const releaseProductionNotes: Partial<Record<string, ComebackProductionNote>> = {
  focus: {
    title: '《FOCUS》制作手记',
    lead: '整理自《FOCUS》录音室幕后、编舞练习室、MV 三日实拍花絮，以及发行媒体 Showcase 与 Wonderland 专访等公开一手资料。每条记录按「当事人亲述」与「画面可见」区分证据，并附可直接定位至原视频分秒或报道原文的来源。',
    sections: [
      {
        id: 'vocal-recording',
        title: '一、冷冽 House 音色与录音室雕琢',
        subtitle: '声音录制 · 女低音本音契合与英文咬字打磨',
        points: [
          {
            kind: '当事人亲述',
            speaker: 'JIWOO · YE-ON',
            text: 'JIWOO 在 Wonderland 专访中将首张迷你专辑《FOCUS》形容为“一张记录 Hearts2Hearts 真实模样的快照（a snapshot of who Hearts2Hearts really are）”，称主打曲是“冷酷又时髦的 House 曲目（cool and chic house track）”；YE-ON 则解释曲名代表“全世界把目光聚焦到我们身上的瞬间”。',
            sources: [{ label: 'Wonderland 专访（2025.10.29）', url: 'https://www.wonderlandmagazine.com/2025/10/29/interview-hearts2hearts/' }],
          },
          {
            kind: '当事人亲述',
            speaker: 'JIWOO',
            text: 'JIWOO 在录音室亲述，自己的本音原本偏向女低音，练习生时期声乐老师便常让她跟唱低音歌曲；但从《The Chase》到《STYLE》曲风偏明亮轻快，她一直努力抬高音调贴合歌曲。直到录完《FOCUS》，指导老师肯定道“幸好这个组合里有女低音”，让她首次真正发挥出自己的音域优势。',
            sources: [{ label: 'FOCUS 录音幕后 · 27:14', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=1634s' }],
          },
          {
            kind: '当事人亲述',
            speaker: 'YE-ON · A-NA · CARMEN · STELLA · IAN',
            text: 'YE-ON 点名感谢合作多次且氛围亲切的声乐指导 JSONG 老师（同见于《Flutter》作曲署名）；负责前奏的 A-NA 监棚时自问 Intro Chorus 是否“听起来太善良”并加气泡音录出对比版；CARMEN 坦言不能唱得太开朗、须以平淡感消化，直言“真的是最难的歌曲”；STELLA 获作曲老师与 A&R 赞为“王牌（Ace）”，称 Pre-Chorus 1“世界减去你 那太无趣”是写给 S2U 的告白；IAN 指出老师要求带着“Queen / Chic / Dodo / 冰冷”的心态去唱。',
            sources: [
              { label: 'YE-ON 谈 JSONG · 06:30', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=390s' },
              { label: 'A-NA 前奏试唱 · 13:28', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=808s' },
              { label: 'CARMEN 访谈 · 18:18', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=1098s' },
              { label: 'STELLA 解读歌词 · 23:45', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=1425s' },
              { label: 'IAN 谈心态 · 31:59', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=1919s' },
            ],
          },
          {
            kind: '画面可见',
            speaker: 'YUHA · YE-ON · JUUN · CARMEN · STELLA',
            text: '第一棒 YUHA 身穿红字白 T 恤在蓝紫灯光棚内反复微调“My subject”气泡音并去掉“那~色调”颤音；YE-ON 练唱“but you”因连读听感偏“Few”而伴着节拍重录“view”；JUUN 与压轴的 IAN 各自在棚内反复攻克“anything”的“th”送气咬字；CARMEN 戴棒球帽与黑框眼镜在紫光棚内对照歌词扣紧“I cannot”的“n”音，随后留下来与 STELLA 合录发力版“Hey”chant。',
            sources: [
              { label: 'YUHA 首棒调音 · 00:22', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=22s' },
              { label: 'YE-ON 节拍咬字 · 04:57', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=297s' },
              { label: 'JUUN 反复练 th · 07:46', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=466s' },
              { label: 'CARMEN 棚内 · 15:45', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=945s' },
              { label: 'STELLA 合唱 chant · 19:38', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=1178s' },
            ],
          },
        ],
      },
      {
        id: 'choreo-sync',
        title: '二、锁舞根底与八人刀群舞细节对齐',
        subtitle: '编舞与舞台 · 练习室构图与手势角度统一',
        points: [
          {
            kind: '当事人亲述',
            speaker: 'JUUN · YUHA',
            text: '录音时尚未学习编舞的 JUUN 在棚内已听感预判舞蹈会加入 House steps 与 Voguing 等元素；进入正式练习室后，YUHA 介绍“我们的《FOCUS》编舞是以锁舞（Locking）为基础的编舞”，并回忆练习生时期上完锁舞课全员胳膊酸痛，还曾与 JUUN 两人一起上过 Crump 舞蹈课。',
            sources: [
              { label: 'JUUN 录音期预判 · 10:41', url: 'https://www.youtube.com/watch?v=XVdM_RZGnok&t=641s' },
              { label: 'YUHA 谈锁舞基础 · 14:03', url: 'https://www.youtube.com/watch?v=_xqnBLjzdzQ&t=843s' },
            ],
          },
          {
            kind: '当事人亲述',
            speaker: 'A-NA · JIWOO · CARMEN · STELLA（媒体 Showcase）',
            text: '2025 年 10 月 20 日首尔发行媒体 Showcase 上，A-NA 表示“多成员阵容爆发的能量与‘刀群舞’正是 Hearts2Hearts 的魅力”；JIWOO 对比出道初称守住刀群舞的同时学会了更从容地享受舞台；CARMEN 把配合归功于练习生时期共同积淀的信任；STELLA 则提到出道初忙着找镜头，如今懂得和观众眼神互动、带动呼应。',
            sources: [{ label: 'iMBC 媒体 Showcase 报道（2025.10.20）', url: 'https://www.imbc.com/broad/enews/view.html?idx=480929' }],
          },
          {
            kind: '画面可见',
            speaker: '全体成员 · 练习室细节课',
            text: '浅灰白色镜面练习室内，全员身穿私服围绕 A-NA 连手列阵起手前奏队形；进入细节校准课，队长 JIWOO 询问手臂放落动作走直线还是波浪，指导老师拍板“按肩线直接放下来”；另一段镜前核对中，团队把原本握拳、摊掌不一的动作统一改为“手掌并竖起食指”。',
            sources: [
              { label: '前奏围绕 A-NA 列阵 · 00:27', url: 'https://www.youtube.com/watch?v=_xqnBLjzdzQ&t=27s' },
              { label: 'JIWOO 确认肩线 · 08:21', url: 'https://www.youtube.com/watch?v=_xqnBLjzdzQ&t=501s' },
              { label: '统一竖起食指手势 · 23:18', url: 'https://www.youtube.com/watch?v=_xqnBLjzdzQ&t=1398s' },
            ],
          },
        ],
      },
      {
        id: 'mv-filming',
        title: '三、威亚动作戏与三日实拍的视觉蜕变',
        subtitle: '视觉概念 · 从校园设定到暗色芭蕾与烟花尾场',
        points: [
          {
            kind: '当事人亲述',
            speaker: 'A-NA · JUUN · CARMEN',
            text: 'A-NA 谈及这是团队首次在 MV 加入动作戏并提前练威亚，想借此展现“我也可以成为很酷的女生”；JUUN 透露自己看到 aespa 前辈在 MV 里吊威亚的花絮后便一直向往；次日更换造型后，CARMEN 欣喜地表示暗黑帅气风是早就想尝试的概念；A-NA 与成员们在末场烟花布景旁对比过往“清纯校园少女”MV，坦言动作戏、暗色变身与焰火收尾带来了新鲜蜕变。',
            sources: [
              { label: '动作戏初体验 · 00:42', url: 'https://www.youtube.com/watch?v=WyeJAh9iIIY&t=42s' },
              { label: 'JUUN 谈威亚憧憬 · 06:26', url: 'https://www.youtube.com/watch?v=WyeJAh9iIIY&t=386s' },
              { label: 'A-NA 威亚心声 · 19:20', url: 'https://www.youtube.com/watch?v=WyeJAh9iIIY&t=1160s' },
              { label: 'CARMEN 谈新造型 · 09:54', url: 'https://www.youtube.com/watch?v=RE89HeUXOSM&t=594s' },
              { label: '对比清纯前作 · 23:56', url: 'https://www.youtube.com/watch?v=RE89HeUXOSM&t=1436s' },
            ],
          },
          {
            kind: '画面可见',
            speaker: '全体成员 · MV 三日实拍现场',
            text: '全片共拍三天，辗转坡州片场、酒店及乘船抵达的末场外景：包含 JIWOO 与 A-NA 的吊威亚对峙、以 0.5 倍速慢放拍摄的群舞镜头；中后期切换至 JUUN 长美甲变身特写、CARMEN 与 A-NA 同款妆发镜像“双胞胎”及全员“芭蕾 CORE”群舞；JIWOO 顶着强风机吹来的试卷反复补拍，最后全员在仅有 10 次烟花机会的限制下完成夜间焰火群舞收官。',
            sources: [
              { label: 'JIWOO 威亚对峙 · 21:05', url: 'https://www.youtube.com/watch?v=WyeJAh9iIIY&t=1265s' },
              { label: '0.5 倍速慢放群舞 · 24:15', url: 'https://www.youtube.com/watch?v=WyeJAh9iIIY&t=1455s' },
              { label: 'JUUN 长美甲变身 · 06:11', url: 'https://www.youtube.com/watch?v=RE89HeUXOSM&t=371s' },
              { label: '双胞胎与芭蕾风 · 11:01', url: 'https://www.youtube.com/watch?v=RE89HeUXOSM&t=661s' },
              { label: '强风机试卷镜头 · 20:33', url: 'https://www.youtube.com/watch?v=RE89HeUXOSM&t=1233s' },
              { label: '限 10 次烟花尾场 · 22:38', url: 'https://www.youtube.com/watch?v=RE89HeUXOSM&t=1358s' },
            ],
          },
        ],
      },
    ],
  },
}
