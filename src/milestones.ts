import type { Milestone } from './data'

const seoulFanmeetingNotice = { label: 'Weverse 首尔场公告', url: 'https://weverse.io/hearts2hearts/notice/32431' }
const seoulFanmeetingRecap = { label: '首尔两场官方回顾', url: 'https://www.youtube.com/watch?v=E1EvouIFgi8' }
const northAmericaShowcaseNotice = { label: 'Weverse 北美场公告', url: 'https://weverse.io/hearts2hearts/notice/32514' }
const northAmericaShowcaseRecap = { label: 'YE-ON 北美两站演后回顾', url: 'https://weverse.io/hearts2hearts/artist/4-224325234?hl=ko' }

const milestoneAdditions: Milestone[] = [
  {
    date: '2025-10-27', dateNote: '公布日', category: '实体成绩',
    title: '《FOCUS》Hanteo 首周销量 425,146 张',
    detail: '首周实体销量统计区间为 10 月 20 日至 26 日。',
    sources: [{ label: 'Hanteo 首周数据', url: 'https://www.hanteonews.com/en/article/84626' }],
  },
  {
    date: '2026-02-21', category: '标志性事件',
    title: '《HEARTS 2 HOUSE》首尔第 1 场',
    detail: '已举办。2026 Hearts2Hearts FANMEETING <HEARTS 2 HOUSE> 第 1 场，当地日期 2026.02.21，韩国首尔 · 奥林匹克公园 Olympic Hall。',
    sources: [seoulFanmeetingNotice, seoulFanmeetingRecap],
  },
  {
    date: '2026-02-22', category: '标志性事件',
    title: '《HEARTS 2 HOUSE》首尔第 2 场',
    detail: '已举办。2026 Hearts2Hearts FANMEETING <HEARTS 2 HOUSE> 第 2 场，当地日期 2026.02.22，韩国首尔 · 奥林匹克公园 Olympic Hall。',
    sources: [seoulFanmeetingNotice, seoulFanmeetingRecap],
  },
  {
    date: '2026-03-19', category: '标志性事件',
    title: '《HEARTS 2 HOUSE》北美 Showcase 布鲁克林站',
    detail: '已举办。2026 Hearts2Hearts Premiere Showcase <HEARTS 2 HOUSE> in North America，当地日期 2026.03.19，美国纽约市布鲁克林 · Brooklyn Paramount。',
    sources: [northAmericaShowcaseNotice, northAmericaShowcaseRecap],
  },
  {
    date: '2026-03-22', category: '标志性事件',
    title: '《HEARTS 2 HOUSE》北美 Showcase 洛杉矶站',
    detail: '已举办。2026 Hearts2Hearts Premiere Showcase <HEARTS 2 HOUSE> in North America，当地日期 2026.03.22，美国洛杉矶 · The Wiltern。',
    sources: [northAmericaShowcaseNotice, northAmericaShowcaseRecap],
  },
  {
    date: '2026-03-28', category: '标志性事件',
    title: '《HEARTS 2 HOUSE》雅加达站',
    detail: '已举办。2026 Hearts2Hearts FANMEETING <HEARTS 2 HOUSE> in JAKARTA，当地日期 2026.03.28，印度尼西亚雅加达 · Tennis Indoor Senayan。',
    sources: [
      { label: 'Weverse 雅加达场公告', url: 'https://weverse.io/hearts2hearts/notice/32887' },
      { label: '雅加达官方演后幕后', url: 'https://www.youtube.com/watch?v=FixMQXZWzuw' },
    ],
  },
  {
    date: '2026-05-22', category: '音源与播放',
    title: '《RUDE!》成为组合首支 YouTube 播放破亿的 MV',
    detail: '据 SM Entertainment，当天韩国时间约 06:00 突破 1 亿次播放。',
    sources: [{ label: 'Newsis 引述 SM', url: 'https://www.newsis.com/view/NISX20260522_0003641553' }],
  },
  {
    date: '2026-05-23', dateNote: '公布日', category: '音源与播放',
    title: '《RUDE!》Spotify 累计播放破亿',
    detail: '继《The Chase》和《STYLE》之后，成为组合第三首在 Spotify 突破 1 亿次累计播放的歌曲。',
    sources: [{ label: 'Newsis 数据报道', url: 'https://mobile.newsis.com/view/NISX20260523_0003641881' }],
  },
  {
    date: '2026-06-29', dateNote: '公布日', category: '实体成绩',
    title: '《Lemon Tang》Hanteo 首周销量 592,312 张',
    detail: '首周实体销量统计区间为 6 月 22 日至 28 日。',
    sources: [{ label: 'Hanteo 首周数据', url: 'https://www.hanteonews.com/en/article/92717' }],
  },
  {
    date: '2026-10-26', dateNote: '公布日', category: '音源与播放',
    title: '《FOCUS》Spotify 累计播放破亿',
    detail: '《FOCUS》成为组合第四首在 Spotify 突破 1 亿次累计播放的歌曲。',
    sources: [{ label: 'STARNEWS 数据报道', url: 'https://www.starnewskorea.com/ru/music/2026/10/26/2026102613105552937' }],
  },
  {
    date: '2026-11-19', dateNote: '统计截止日', category: '音源与播放',
    title: '《RUDE!》Spotify 累计播放突破 2 亿',
    detail: 'SM Entertainment 在 11 月 23 日公布，截至 11 月 19 日，该曲累计播放已突破 2 亿次。',
    sources: [{ label: 'Newspim 引述 SM', url: 'https://www.newspim.com/news/view/20261123000843' }],
  },
]

const ceremonyMilestones: Milestone[] = [
  {
    date: '2025-05-28', category: '获奖',
    title: '2025 Asia Star Entertainer Awards',
    detail: '在日本横滨举行的 ASEA 颁奖礼上获得新人奖。',
    awards: [
      { name: 'The Best New Artist', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'ASEA 官方获奖名单', url: 'https://www.asea.kr/en/winner/2025' },
    ],
  },
  {
    date: '2025-06-21', category: '获奖',
    title: '第 34 届首尔歌谣大赏',
    detail: '获得首尔歌谣大赏新人奖。',
    awards: [
      { name: 'Rookie of the Year', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: '当届获奖名单', url: 'https://www.soompi.com/article/1754184wpp/winners-of-the-34th-seoul-music-awards' },
    ],
  },
  {
    date: '2025-08-21', category: '获奖',
    title: '2025 K-World Dream Awards',
    detail: '获颁 Super Rookie 奖。',
    awards: [
      { name: 'Super Rookie Award', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: '当届获奖名单', url: 'https://www.soompi.com/article/1768365wpp/winners-of-the-2025-k-world-' },
    ],
  },
  {
    date: '2025-08-28', category: '获奖', dateNote: '公布日',
    title: '2025 Brand of the Year Awards',
    detail: '韩国与印尼评选各获一项。',
    awards: [
      { name: 'Female Rookie Idol', recipient: 'Hearts2Hearts' },
      { name: 'Female Idol Rising Star（印尼）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'JoyNews24 评选结果', url: 'https://www.joynews24.com/view/1880804' },
      { label: '各地区获奖名单', url: 'https://www.soompi.com/article/1769722wpp/winners-of-the-brand-of-the-year-awards-2025' },
    ],
  },
  {
    date: '2025-09-20', category: '获奖',
    title: '2025 The Fact Music Awards',
    detail: '在澳门举行的颁奖礼获颁 Next Leader 奖。',
    awards: [
      { name: 'Next Leader Award', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'Media Pen 颁奖报道', url: 'https://www.mediapen.com/news/view/1044288' },
    ],
  },
  {
    date: '2025-11-15', category: '获奖',
    title: '2025 Korea Grand Music Awards',
    detail: '组合获 IS Rising Star，CARMEN 另获新人组别的个人票选奖。',
    awards: [
      { name: 'IS Rising Star', recipient: 'Hearts2Hearts' },
      { name: 'Trend of the Year（Rookie）', recipient: 'CARMEN' },
    ],
    sources: [
      { label: 'Edaily 当天获奖报道', url: 'https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02617446642366048' },
      { label: 'CARMEN 获奖报道', url: 'https://rri.co.id/jakarta/hiburan/1979742/carmen-raih-penghargaan-rookie-di-kgma-2025' },
      { label: 'KGMA 官方投票结果', url: 'https://kgma-is.com/locales/en/vote-result-2025.html' },
    ],
  },
  {
    date: '2025-11-29', category: '获奖',
    title: '2025 MAMA Awards 获得三项荣誉',
    detail: '颁奖礼于 11 月 28–29 日在香港启德体育园举行。',
    awards: [
      { name: 'Best New Artist', recipient: 'Hearts2Hearts', date: '2025-11-28' },
      { name: 'Fans’ Choice Female Top 10', recipient: 'Hearts2Hearts', date: '2025-11-28' },
      { name: 'Olive Young K-Beauty Artist', recipient: 'Hearts2Hearts', date: '2025-11-29' },
    ],
    sources: [
      { label: 'Mnet 获奖回顾', url: 'https://www.youtube.com/watch?v=HkyU5HyaSoI' },
      { label: 'CJ ENM 颁奖礼报道', url: 'https://program.tving.com/en/news/2025-mama-awards-demonstrates-musics-power-to-heal-and-unite-in-moving-two-nights-performances/' },
      { label: '第一天名单', url: 'https://www.soompi.com/article/1801473wpp/winners-of-2025-mama-awards-chapter-1' },
      { label: '第二天名单', url: 'https://www.soompi.com/article/1801553wpp/winners-of-2025-mama-awards-chapter-2' },
    ],
  },
  {
    date: '2025-12-20', category: '获奖',
    title: '2025 Melon Music Awards 获得两项荣誉',
    detail: '在首尔高尺天空巨蛋获颁年度新人及全球票选奖。',
    awards: [
      { name: 'New Artist of the Year', recipient: 'Hearts2Hearts' },
      { name: 'Berriz Global Fans’ Choice', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'Melon 官方获奖名单', url: 'https://www.melon.com/mma/result.htm?mmaYear=2025' },
    ],
  },
  {
    date: '2026-01-06', category: '获奖',
    title: '2026 Korea First Brand Awards',
    detail: '获颁韩国、印尼和越南评选的女子新人偶像奖。',
    awards: [
      { name: 'Female Rookie Idol（韩国）', recipient: 'Hearts2Hearts' },
      { name: 'Female Rookie Idol（印尼）', recipient: 'Hearts2Hearts' },
      { name: 'Female Rookie Idol（越南）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: '韩国获奖报道', url: 'https://www.joynews24.com/view/1924415' },
      { label: '各地区获奖名单', url: 'https://www.idntimes.com/korea/knews/daftar-lengkap-pemenang-korea-first-brand-awards-2026-00-6x7yf-sx8ym8' },
    ],
  },
  {
    date: '2026-01-10', category: '获奖',
    title: '第 40 届金唱片奖',
    detail: '获得该届女子人气奖。',
    awards: [
      { name: 'Upbit Most Popular Artist（Female）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: '韩联社颁奖报道', url: 'https://www.yna.co.kr/view/AKR20260111000800005' },
    ],
  },
  {
    date: '2026-02-11', category: '获奖',
    title: '2026 D Awards',
    detail: '获颁该届新人奖 Silver Label。',
    awards: [
      { name: 'D Awards Dreams（Silver Label）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: '当届获奖名单', url: 'https://www.soompi.com/article/1818907wpp/winners-of-2026-d-awards' },
    ],
  },
  {
    date: '2026-02-15', category: '获奖',
    title: '第 33 届 Hanteo Music Awards',
    detail: '该届奖项以 2025 年命名，典礼于 2026 年 2 月 15 日举行。',
    awards: [
      { name: 'Rookie of the Year', recipient: 'Hearts2Hearts' },
      { name: 'Best Artist Pick（Female）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: '当届获奖名单', url: 'https://kwavesandbeyond.com/winners-of-the-33rd-hanteo-music-awards/' },
      { label: 'YE-ON 新人奖回顾', url: 'https://weverse.io/hearts2hearts/artist/3-220742494' },
    ],
  },
  {
    date: '2026-04-25', category: '获奖',
    title: '2026 微博国际娱乐大奖',
    detail: '在澳门获颁年度海外新势力组合奖。',
    awards: [
      { name: 'New Force Overseas Group of the Year', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'YTN 获奖报道', url: 'https://star.ytn.co.kr/_sn/0117_202604280958039915' },
    ],
  },
  {
    date: '2026-04-30', category: '获奖',
    title: '2026 Brand Customer Loyalty Awards',
    detail: '获评女子偶像热门趋势组别第一。',
    awards: [
      { name: 'Hot Trend Female Idol', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: '韩国消费者论坛获奖公告', url: 'https://x.com/kcforum/status/2049655457019822447' },
    ],
  },
  {
    date: '2026-05-17', category: '获奖',
    title: '2026 Asia Star Entertainer Awards',
    detail: '在颁奖礼第二天获得本赏及最佳女子组合奖。',
    awards: [
      { name: 'The Platinum（Bonsang）', recipient: 'Hearts2Hearts' },
      { name: 'Best Group（Female）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'JoyNews24 获奖报道', url: 'https://m.joynews24.com/v/1969280' },
      { label: 'A-NA 获奖回顾', url: 'https://weverse.io/hearts2hearts/artist/4-229961168' },
    ],
  },
  {
    date: '2026-06-20', category: '获奖',
    title: '第 35 届首尔歌谣大赏',
    detail: '获得颁奖礼本赏。',
    awards: [
      { name: 'Main Prize（Bonsang）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'Sports Donga 获奖报道', url: 'https://sports.donga.com/ent/article/all/20260621/134151011/1' },
      { label: '当届获奖名单', url: 'https://www.soompi.com/article/1849147wpp/winners-of-the-35th-seoul-music-awards' },
    ],
  },
  {
    date: '2026-07-25', category: '获奖',
    title: '2026 KM Chart Awards',
    detail: '获得最佳女子组合及 Ultimate 12 本赏。',
    awards: [
      { name: 'Best Female Group', recipient: 'Hearts2Hearts' },
      { name: 'Ultimate 12（Bonsang）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'A-NA 获奖回顾', url: 'https://weverse.io/hearts2hearts/artist/3-237183428?hl=ko' },
      { label: '当届获奖名单', url: 'https://www.soompi.com/article/1857355wpp/winners-of-the-km-chart-awards-kma-2026' },
    ],
  },
  {
    date: '2026-08-22', category: '获奖',
    title: '2026 TMElive International Music Awards',
    detail: '在香港启德体育场获颁国际新势力组合奖。',
    awards: [
      { name: 'Rising International Group', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'Maeil Business 颁奖报道', url: 'https://www.mk.co.kr/news/entertain/12136563' },
    ],
  },
  {
    date: '2026-08-27', category: '获奖',
    title: '2026 K-World Dream Awards',
    detail: '组合获两项荣誉，CARMEN 获得女子个人票选奖。',
    awards: [
      { name: 'Global Music Artist Award', recipient: 'Hearts2Hearts' },
      { name: 'K-World Dream Artist Award', recipient: 'Hearts2Hearts' },
      { name: 'Female Solo Popularity Award', recipient: 'CARMEN' },
    ],
    sources: [
      { label: '当届获奖名单', url: 'https://www.soompi.com/article/1866285wpp/winners-of-2026-k-world-dream-awards' },
      { label: 'CNN Indonesia：CARMEN 获奖', url: 'https://www.cnnindonesia.com/hiburan/20260831150920-234-1398335/carmen-h2h-menang-dan-cetak-sejarah-dapat-ucapan-selamat-kbri' },
    ],
  },
  {
    date: '2026-09-01', category: '获奖', dateNote: '公布日',
    title: '2026 Brand of the Year Awards',
    detail: '韩国、越南和印尼评选分别颁发一项荣誉。',
    awards: [
      { name: 'Female Idol（韩国）', recipient: 'Hearts2Hearts' },
      { name: 'Female Idol（越南）', recipient: 'Hearts2Hearts' },
      { name: 'Hot Trend Female Idol（印尼）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: '韩国消费者论坛：韩国', url: 'https://x.com/kcforum/status/2094579728233734627' },
      { label: '韩国消费者论坛：越南', url: 'https://x.com/kcforum/status/2094585150181122213' },
      { label: '韩国消费者论坛：印尼', url: 'https://x.com/kcforum/status/2094585496903307723' },
      { label: 'IDN Times 获奖名单', url: 'https://www.idntimes.com/korea/kpop/daftar-pemenang-brand-of-the-year-awards-2026-xodiac-hingga-cortis-00-syg99-g1sh78/amp' },
    ],
  },
  {
    date: '2026-11-08', category: '获奖',
    title: '2026 Korea Grand Music Awards',
    detail: '在 Music Day 获颁 Global Hot Star 及 Best Music 本赏。',
    awards: [
      { name: 'Global Hot Star', recipient: 'Hearts2Hearts' },
      { name: 'Best Music（Bonsang）', recipient: 'Hearts2Hearts' },
    ],
    sources: [
      { label: 'Music Day 获奖名单', url: 'https://www.soompi.com/article/1885017wpp/winners-of-2026-korea-grand-music-awards-music-day' },
    ],
  },
]

const musicShowMilestones: Milestone[] = [
  {
    date: '2025-03-11', category: '获奖',
    title: '《The Chase》获《THE SHOW》一位',
    detail: 'SBS M《THE SHOW》3 月 11 日播出，Hearts2Hearts 凭出道曲《The Chase》拿到组合首个打歌一位。',
    sources: [
      { label: 'THE SHOW CHOICE 官方片段', url: 'https://www.youtube.com/watch?v=1ob4zE2jE50' },
      { label: 'SM 首冠资料', url: 'https://cdn2.smentertainment.com/wp-content/uploads/2025/05/1Q25_ScriptENG_CEO-Message_250507_vF-1.pdf#page=2' },
    ],
  },
  {
    date: '2025-10-28', category: '获奖',
    title: '《FOCUS》获《THE SHOW》一位',
    detail: 'SBS M《THE SHOW》10 月 28 日播出，节目官方结果片段标注获奖曲为《FOCUS》。',
    sources: [
      { label: 'THE SHOW CHOICE 官方片段', url: 'https://www.youtube.com/watch?v=Afo8g6dPNoA' },
    ],
  },
  {
    date: '2026-03-05', category: '获奖',
    title: '《RUDE!》获《M COUNTDOWN》一位',
    detail: 'Mnet《M COUNTDOWN》第 918 期，3 月 5 日播出。',
    sources: [
      { label: 'Mnet 第 918 期预告', url: 'https://www.youtube.com/watch?v=nWH7ikytoPQ' },
      { label: 'STELLA 当日确认一位', url: 'https://weverse.io/hearts2hearts/artist/4-222017660' },
      { label: 'iMBC 回顾《M COUNTDOWN》结果', url: 'https://enews.imbc.com/News/RetrieveNewsInfo/498026' },
    ],
  },
  {
    date: '2026-03-14', category: '获奖',
    title: '《RUDE!》获《Show! Music Core》一位',
    detail: 'MBC《Show! Music Core》3 月 14 日播出，组合首次获得无线电视台音乐节目一位。',
    sources: [
      { label: 'MBC 3 月 14 日榜单', url: 'https://imbbs.imbc.com/v2/view.aspx?bid=chart_ranking&list_id=7183258&list_use=1&next_list_id=7183099&page=1&pre_list_id=6824557' },
      { label: 'MBC 官方安可', url: 'https://www.youtube.com/watch?v=U2ZBXw_f0t0' },
      { label: 'iMBC 首个无线台一位报道', url: 'https://enews.imbc.com/News/RetrieveNewsInfo/498026' },
    ],
  },
  {
    date: '2026-03-19', category: '获奖',
    title: '《RUDE!》获《M COUNTDOWN》一位',
    detail: 'Mnet《M COUNTDOWN》第 920 期，3 月 19 日播出。',
    sources: [
      { label: '第 920 期节目资料', url: 'https://tv.apple.com/kr/episode/episode-920/umc.cmc.vy78aldofba9kpl0m7x6aymw?l=en&showId=umc.cmc.513unqy7bd24b1fsh1xat907j' },
      { label: 'Circle Chart 节目结果回顾', url: 'https://www.youtube.com/watch?v=3vo4Aiyyt-0' },
      { label: 'YE-ON 确认一位', url: 'https://weverse.io/hearts2hearts/artist/2-171599324' },
    ],
  },
  {
    date: '2026-03-21', category: '获奖',
    title: '《RUDE!》获《Show! Music Core》一位',
    detail: 'MBC《Show! Music Core》3 月 21 日播出，官方榜单列为第 1 名。',
    sources: [
      { label: 'MBC 3 月 21 日榜单', url: 'https://imbbs.imbc.com/v2/view.aspx?bid=chart_ranking&list_id=7183413&list_use=1&next_list_id=7183258&page=1&pre_list_id=6824557' },
    ],
  },
  {
    date: '2026-03-22', category: '获奖',
    title: '《RUDE!》获 SBS《人气歌谣》一位',
    detail: 'SBS《人气歌谣》3 月 22 日播出。',
    sources: [
      { label: 'SBS 3 月第 4 周榜单', url: 'https://programs.sbs.co.kr/enter/gayo/board/54771?board_no=419353&cmd=view&page=1' },
      { label: 'Circle Chart 节目结果回顾', url: 'https://www.youtube.com/watch?v=3vo4Aiyyt-0' },
    ],
  },
  {
    date: '2026-07-02', category: '获奖',
    title: '《Lemon Tang》获《M COUNTDOWN》一位',
    detail: 'Mnet《M COUNTDOWN》第 935 期，7 月 2 日播出。',
    sources: [
      { label: 'M2 官方一位安可', url: 'https://www.youtube.com/watch?v=d2B1pbf4vzw' },
      { label: 'Mnet 第 935 期节目舞台', url: 'https://www.youtube.com/watch?v=WW_cCmhqNI8' },
    ],
  },
  {
    date: '2026-07-08', category: '获奖',
    title: '《Lemon Tang》获《SHOW CHAMPION》一位',
    detail: 'MBC M《SHOW CHAMPION》第 602 期，7 月 8 日播出。',
    sources: [
      { label: 'MBC PLUS 官方一位与获奖感言', url: 'https://www.youtube.com/watch?v=t5bJmsLcj5g' },
      { label: 'MBC PLUS 第 602 期节目舞台', url: 'https://www.youtube.com/watch?v=UW8uzoxOqnA' },
    ],
  },
]

export const additionalMilestones = [...milestoneAdditions, ...ceremonyMilestones, ...musicShowMilestones]
