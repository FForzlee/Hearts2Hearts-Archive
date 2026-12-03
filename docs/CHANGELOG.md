# CHANGELOG.md — 历史验收记录

## 2026-12-03 资料页首屏与团综目录

- 压缩资料页标题及留白。Chrome 1440×900 下，大事记首条、团综首卡和行程首条分别上移约 55 px，390×844 下分别上移约 36 px。桌面团综及行程目录与首项齐平，行程空结果时对齐状态提示。复测分区直达、切换、延迟载入、筛选清除和手机正文前导航。
- 逐一核对七个官方播放列表及官方频道的 246 条公开视频。七个系列补至 173 条，包含 12 条播放列表之外且归属可核实的频道视频。原有《둘셋하투하》10 集与分集指南保留。核对合计 183 个唯一视频 ID、官方公开日期与长系列的键盘展开。 [官方播放列表](https://www.youtube.com/@hearts2hearts.official/playlists) · [官方公开视频](https://www.youtube.com/@hearts2hearts.official/videos)
- 《둘셋하투하》按发布日期从新到旧显示，默认预览 EP.9–6。Chrome 1440×900 与 390×844 下验证各系列独立开合、展开按钮移至列表末尾，以及鼠标和触摸展开时保留滚动位置。Enter 展开后聚焦第一条新增节目，空格收起后聚焦预览末尾的按钮。
- `pnpm build` 与 `git diff --check` 均通过。

## 2026-12-03 回归专题与档案页面

- 复测回归专题直拍的鼠标与键盘展开和收起。15 个专题的 37 条曲目均有署名或适用说明。核对《The Chase》封面、两首歌的歌词入口及与专辑详情共享的 Mini Book 配置。[Weverse 官方预售公告](https://shop.weverse.io/ja/shop/JPY/artists/213/notices/7445)
- 验收首页与成员列表的 ICONIC HEART 默认照片、照片墙的三行预览及新旧顺序、舞台直拍 651 条记录的双向日期排序、资料与时间线目录对齐，以及团综标题图标。抽查照片墙实际使用 720 px 缩略图。
- 在无头 Chrome 验证《The Chase》曲目区在 320 px 手机模拟和 390 px 窄屏堆叠，在 1440 px 横排。歌词与配置可展开。带传统滚动条的 320 px 桌面窗口仍受全站既有最小宽度限制。`pnpm build`、`pnpm build:pages` 和 `git diff --check` 均通过。

## 2026-12-03 官网肖像、时间线与资料目录

- 修复官网肖像的图库路径，缺省前缀按空字符串处理。在本地站点与 Pages 子路径从八位成员各自的「成员照片」入口检查 `currentSrc` 和 `naturalWidth`，八张缩略图均为 720 px，详情均使用 `1200` 目录内的 1000 px 官网源图。抽查 STELLA 的《The Chase》概念照，缩略图与详情分别为 720 px 和 1200 px。
- 无头 Chrome 在 1440 px、1024 px、390 px 验收时间线与资料页，检查目录位置、滚动、横向溢出、键盘操作、回归专题入口、资料深链接与浏览器前进后退，并核对里程碑筛选、团综卡片和行程加载更多。时间线保留入场动效。
- 在本地站点与 Pages 子路径从首页「S2U 档案室」点击「资料」，均进入默认的「里程碑与荣誉」。`pnpm build`、`pnpm build:pages` 与 `git diff --check` 均通过。
- 将全宽按钮样式限定在侧栏目录内，恢复专辑页的紧凑年份按钮。无头 Chrome 在本地和 Pages 子路径的 1440 px、1024 px、390 px 验证按钮横排、键盘年份筛选及与发行类型组合筛选，并在两种桌面宽度抽查时间线和资料页侧栏。

## 2026-12-03 专辑筛选与回归专题入口

- 主分支整合顶部「首页」与首页入场动画。生产构建通过，无头 Edge 在 1440 px、390 px 视口复测三种筛选、三个专题入口与手记开合，并捕获从专辑页返回首页时的相框入场动画事件。
- `pnpm build` 通过。使用无头 Chrome 在 1440 px 与 390 px 视口验收，三种发行筛选分别显示 15、9、6 张发行，顺序与原列表一致。年份可组合筛选，关闭详情后恢复筛选与封面焦点。
- 两种视口均打开了全部 15 个发行详情，确认《The Chase》《FOCUS》《Lemon Tang》有整行专题入口，逐一验证对应专题及键盘焦点。
- 《FOCUS》专题底部的制作手记默认收起，可用键盘或点击展开与收起。浏览器无障碍树反映展开状态，收起时会跳过正文链接，展开后可访问原有 3 节内容与 29 个来源链接。

## 2026-12-02 工作区与 Pages 迁移

三个工作区移至 `Hearts2Hearts-Archive`，保留同一 Git 仓库、分支历史与 stash。原 Sol 分支改为 `codex/content-gpt`，保持提交 `7541dc4`。三个工作区的 `pnpm build` 均通过，主站的 Pages 构建核对了本地默认路径及工作流传入的路径。

## 2026-12-02 本地集成验收

本地 main 合并提交为 `6d99577`，包含 Sol `7541dc4` 与 Gemini `03fe78e`。恢复未提交的歌词功能后，两个构建均通过。在 Pages 子路径用无头 Chrome 核对 16 个入口，覆盖九项内容、八位成员，以及专辑与回归专题的歌词和署名展示。

## 01 歌曲档案

2026-12-02 在 `/albums?release=focus` 补齐《FOCUS》数字版逐曲资料。以发行方数字版曲目顺序为准，每项署名跟随所列来源的原文。

| 曲号与曲名 | 作词 | 作曲 | 编曲 | 核验位置 |
| --- | --- | --- | --- | --- |
| 01 FOCUS | KENZIE | David Wilson / Michael Matosic / Dewain Whitmore / Hailey Collier | dwilly / Michael Matosic | [Bugs 专辑介绍第 01 首](https://music.bugs.co.kr/album/4128980?wl_ref=list_ab_01) |
| 02 Apple Pie | Ondine | Micah Gordon / Gina Kushka | Micah Gordon | [SM 音源简介的制作名单](https://www.youtube.com/watch?v=4k_HiMxY_gg) |
| 03 Pretty Please | SAAY (SOULTRiii) | DEEZ (SOULTRiii) / SoulFish (SOULTRiii) / SAAY (SOULTRiii) | DEEZ (SOULTRiii) / SoulFish (SOULTRiii) | [Bugs 专辑介绍第 03 首](https://music.bugs.co.kr/album/4128980?wl_ref=list_ab_01) |
| 04 Flutter | KENZIE | KENZIE / Andrew Choi / no2zcat / JSONG | KENZIE / no2zcat | [SM 音源简介的制作名单](https://www.youtube.com/watch?v=sXApG5MkuNU) |
| 05 Blue Moon | 조윤경 / 강은유 | Rasmus Gregersen / Daniel Michael Victor / Amanda Thomsen / haventseenyou | DMV & Ras / haventseenyou | [Bugs 专辑介绍第 05 首](https://music.bugs.co.kr/album/4128980?wl_ref=list_ab_01)、[SM 音源简介的制作名单](https://www.youtube.com/watch?v=GxOb7WY88NM) |

- 《Pretty Please》于 2025.09.24 先行发行，环球音乐公告直接指明所属专辑，2025.10.20 的数字版专辑列为第 3 首。[单曲发行页](https://www.universal-music.co.jp/hearts2hearts/products/uu1as-02630/)、[先行公告](https://www.universal-music.co.jp/hearts2hearts/news/2025-09-24-3/)、[专辑曲目页](https://www.universal-music.co.jp/hearts2hearts/products/uu1aa-01021/)
- 五首歌的三种角色均已核实。实体唱片内页及页码待查。《FOCUS》的自动音源简介把编曲署名写为 `Micahel Matosic`，页面采用逐曲唱片说明里的 `Michael Matosic`。[SM 音源简介](https://www.youtube.com/watch?v=eqKhhG4FVoQ)、[Bugs 专辑介绍第 01 首](https://music.bugs.co.kr/album/4128980?wl_ref=list_ab_01)
- `pnpm build` 通过。Chrome 1440 和 390 px 各从封面和深链打开，五首顺序、三类署名及来源链接一致。检查弹窗横向溢出、关闭后回到列表和封面焦点恢复。《STYLE》仍能从封面打开简版曲目并关闭。

## 02 舞台编年

2026-12-02 在 `/timeline/chase` 新增四场首周官方节目舞台。按已核实的播出日升序显示，播出和上传统一换算为韩国时间。四场均有播出资料。

| 节目 | 播出日 | YouTube 上传日 | 看点与定位 | 播出日依据 |
| --- | --- | --- | --- | --- |
| M COUNTDOWN 第 877 期 | 2025.02.27 | 2025.02.27 | 全景中有圆形花架和粉色拖车。[1:22](https://www.youtube.com/watch?v=WK8c3dC1x78&t=82s) | [Mnet 正片标题](https://www.youtube.com/watch?v=WK8c3dC1x78)、[第 877 期节目资料](https://tv.apple.com/kr/episode/episode-877/umc.cmc.75uh1494yhu6ve9c0dg6hhimg?l=en&showId=umc.cmc.513unqy7bd24b1fsh1xat907j) |
| KBS Music Bank | 2025.02.28 | 2025.02.28 | 蓝白街景分列两侧，成员在彩色 H2H 标志前换队形。[0:46](https://www.youtube.com/watch?v=VRFX3zpauzA&t=46s) | [KBS 正片标题](https://www.youtube.com/watch?v=VRFX3zpauzA) |
| MBC Show! Music Core 第 890 期 | 2025.03.01 | 2025.03.01 | 镜头贴近前排成员，粉色店面布景前垂着金色亮线。[2:50](https://www.youtube.com/watch?v=HyvJ9Pfl7_o&t=170s) | [MBC 节目页](https://playvod.imbc.com/Vod/ClipPlay?broadcastId=1000788102701100004) |
| SBS Inkigayo 第 1258 期 | 2025.03.02 | 2025.03.02 | 开场全景可见粉色厅景、中间的圆形台面和后方拱窗。[0:04](https://www.youtube.com/watch?v=HqiaTnoApwk&t=4s) | [SBS 正片](https://programs.sbs.co.kr/enter/gayo/clip/54768/OC474002392?div=live_end)、[SBS 第 1258 期条目](https://programs.sbs.co.kr/enter/gayo/clip/54768/22000554961) |

- MBC 的 YouTube 上传元数据原值为 `2025-02-28T23:25:34-08:00`，换算为韩国时间是 `2025-03-01 16:25:34`。KBS 场的日期以官方正片标题为据，未录入期号。[MBC 正片](https://www.youtube.com/watch?v=HyvJ9Pfl7_o)
- 同一期的 Mnet IAN 直拍、KBS WORLD 8D 版及 SBS 单镜头另录版均未增加场次。原有组合 Performance Video、练习室、MV 和幕后仍可在影音选录找到。[Mnet 直拍](https://www.youtube.com/watch?v=GU8Z83GcrYI)、[KBS WORLD 8D](https://www.youtube.com/watch?v=IlKlmsKvIXs)、[SBS 单镜头版](https://www.youtube.com/watch?v=-ellBgRNf04)、[组合 Performance Video](https://www.youtube.com/watch?v=GtPPT-qSXj8)
- 四支官方视频的公开播放状态、时长及看点前后预览帧均已核对。当前浏览器环境未稳定完成四支视频的连续播放，画面核查依据各正片的时间轴预览帧。
- `pnpm build` 通过。Chrome 1440 和 390 px 下核对四场顺序、日期标签、正片及时间戳链接和横向溢出。《The Chase》原七支影音选录仍显示，FOCUS 的三条观看推荐与理由正常，FOCUS 和 STYLE 专题均不显示舞台编年。

## 06 HEARTS 2 HOUSE 现场档案

2026-12-02 核对《HEARTS 2 HOUSE》官方预告列出的首尔、布鲁克林、洛杉矶和雅加达四站。既有首尔与北美两条合并记载改为按当地日期逐场列出，新增雅加达。五场均有演后证据，标为「已举办」。日本《READY! S2U》有独立活动名和大事记条目。[四站官方预告](https://www.youtube.com/watch?v=K70zrYppVas)、[日本活动公告](https://hearts2heartsofficial.jp/news/2026081203/)

| 城市与场次 | 当地演出日 | 场馆 | 证据 |
| --- | --- | --- | --- |
| 首尔，FANMEETING 第 1 场 | 2026.02.21 | 奥林匹克公园 Olympic Hall | [官方公告](https://weverse.io/hearts2hearts/notice/32431)、[官方回顾](https://www.youtube.com/watch?v=E1EvouIFgi8) |
| 首尔，FANMEETING 第 2 场 | 2026.02.22 | 奥林匹克公园 Olympic Hall | [官方公告](https://weverse.io/hearts2hearts/notice/32431)、[官方回顾](https://www.youtube.com/watch?v=E1EvouIFgi8) |
| 纽约市布鲁克林，Premiere Showcase | 2026.03.19 | Brooklyn Paramount | [官方公告](https://weverse.io/hearts2hearts/notice/32514)、[YE-ON 演后回顾](https://weverse.io/hearts2hearts/artist/4-224325234?hl=ko) |
| 洛杉矶，Premiere Showcase | 2026.03.22 | The Wiltern | [官方公告](https://weverse.io/hearts2hearts/notice/32514)、[YE-ON 演后回顾](https://weverse.io/hearts2hearts/artist/4-224325234?hl=ko) |
| 雅加达，FANMEETING | 2026.03.28 | Tennis Indoor Senayan | [官方公告](https://weverse.io/hearts2hearts/notice/32887)、[官方演后幕后](https://www.youtube.com/watch?v=FixMQXZWzuw) |

- 首尔回顾为两场共用，北美两站已找到成员在官方平台发表的合并回顾，单站官方回顾视频待查。演出按公告中的当地日历日期记录。
- `pnpm build` 通过。Chrome 1440 和 390 px 下从 `/archive?section=milestones` 打开「标志性事件」，核对五条日期、场馆、演后链接与原条目去重，另核对获奖筛选能正常切换。

## 09 打歌一位记录

2026-12-02 盘点原有九条打歌一位，将 `src/data.ts` 里两条移入 `src/milestones.ts`，并按歌曲集中维护。已有页面仍按日期倒序，「获奖」中每场节目仅显示一条。组合首冠和首个无线台一位有官方回顾支持，页面其余场次以曲名、节目、播出日或期次标识。

| 歌曲 | 节目与播出日 | 结果、节目资料与安可 |
| --- | --- | --- |
| The Chase | SBS M THE SHOW · 2025.03.11 | [官方结果视频](https://www.youtube.com/watch?v=1ob4zE2jE50)、[SM 首冠资料](https://cdn2.smentertainment.com/wp-content/uploads/2025/05/1Q25_ScriptENG_CEO-Message_250507_vF-1.pdf#page=2) |
| FOCUS | SBS M THE SHOW · 2025.10.28 | [官方结果视频](https://www.youtube.com/watch?v=Afo8g6dPNoA) |
| RUDE! | Mnet M COUNTDOWN 第 918 期 · 2026.03.05 | [节目预告](https://www.youtube.com/watch?v=nWH7ikytoPQ)、[STELLA 当日确认](https://weverse.io/hearts2hearts/artist/4-222017660)、[iMBC 播出机构回顾](https://enews.imbc.com/News/RetrieveNewsInfo/498026) |
| RUDE! | MBC Show! Music Core · 2026.03.14 | [节目榜单](https://imbbs.imbc.com/v2/view.aspx?bid=chart_ranking&list_id=7183258&list_use=1&next_list_id=7183099&page=1&pre_list_id=6824557)、[官方安可](https://www.youtube.com/watch?v=U2ZBXw_f0t0) |
| RUDE! | Mnet M COUNTDOWN 第 920 期 · 2026.03.19 | [期次资料](https://tv.apple.com/kr/episode/episode-920/umc.cmc.vy78aldofba9kpl0m7x6aymw?l=en&showId=umc.cmc.513unqy7bd24b1fsh1xat907j)、[Circle Chart 节目结果](https://www.youtube.com/watch?v=3vo4Aiyyt-0)、[YE-ON 确认](https://weverse.io/hearts2hearts/artist/2-171599324) |
| RUDE! | MBC Show! Music Core · 2026.03.21 | [节目榜单](https://imbbs.imbc.com/v2/view.aspx?bid=chart_ranking&list_id=7183413&list_use=1&next_list_id=7183258&page=1&pre_list_id=6824557) |
| RUDE! | SBS 人气歌谣 · 2026.03.22 | [节目榜单](https://programs.sbs.co.kr/enter/gayo/board/54771?board_no=419353&cmd=view&page=1)、[Circle Chart 节目结果](https://www.youtube.com/watch?v=3vo4Aiyyt-0) |
| Lemon Tang | Mnet M COUNTDOWN 第 935 期 · 2026.07.02 | [M2 官方一位安可](https://www.youtube.com/watch?v=d2B1pbf4vzw)、[第 935 期舞台](https://www.youtube.com/watch?v=WW_cCmhqNI8) |
| Lemon Tang | MBC M SHOW CHAMPION 第 602 期 · 2026.07.08 | [MBC PLUS 官方一位与获奖感言](https://www.youtube.com/watch?v=t5bJmsLcj5g)、[第 602 期舞台](https://www.youtube.com/watch?v=UW8uzoxOqnA) |

- Mnet 3 月 5 日和 19 日的节目方独立结果视频待查。3 月 22 日原视频在当前环境要求登录，以节目榜单和数据提供方回顾替换。其余场次的独立官方安可待查，结果或感言链接按原用途标注。
- 复查《STYLE》《Pretty Please》《ICONIC HEART (Korean Ver.)》及《Lemon Tang》后续候选，未取得可新增的一位证据。九条对应已有可核查记录，歌曲和组合的全期累计冠次待核完整范围。
- `pnpm build` 通过。Chrome 1440 和 390 px 下在 `/archive?section=milestones` 切换「获奖」，核对九条曲名、日期、节目、来源及安可、无重复记录，其他颁奖礼仍可见。

## 01–04 本地集成

- Gemini 的 `7895cff` 和 `22b79bc` 从共同基线分出，合入 `codex/content-sol` 并保留原提交。成员详情显示个人与小分队活动，大事记原入口保留，团综分区收录《둘셋하투하》EP.0–EP.9 的分集导航。
- `pnpm build` 通过。Chrome 1440 和 390 px 复查歌曲档案、舞台编年、八位成员详情与多人记录、十集标题和时间戳链接参数、其他简版团综。分集时间落点内容将在最终集成时抽查。

## 07 FOCUS 实体唱片版本档案

2026-12-02 在 `/albums?release=focus` 的「发行版本与配置」增加三个可展开版本。每项数量按单份专辑计算，购买套组时仍以每份包装的固定配置和随机池为准。

| 版本 | 固定配置 | 随机封入（各 1 件） | 依据 |
| --- | --- | --- | --- |
| Photobook | 三款封面各自搭配对应印面的 CD-R，均含 88 页写真册。 | 明信片 8 选 1、贴纸 4 选 1、折叠海报 3 选 1、个人小卡 8 选 1、团体小卡 3 选 1。三款共用随机池。 | [Weverse Shop 商品规格](https://shop.weverse.io/en/shop/USD/artists/213/sales/46753) |
| Rule Book | 单款包装、44 页写真册、Mini CD-R、全套 18 张明信片、别针徽章、折叠歌词海报。 | 插画贴纸 A 6 选 1、插画贴纸 B 8 选 1、个人小卡 8 选 1、小分队小卡 4 选 1。 | [Weverse Shop 商品规格](https://shop.weverse.io/en/shop/USD/artists/213/sales/46752) |
| SMini | 八款封面各装钥匙扣珠链及 Music NFC CD，使用兼容手机和 Smart Music Card 应用读取。 | 个人小卡 8 选 1。 | [Weverse Shop 商品规格](https://shop.weverse.io/en/shop/USD/artists/213/sales/45587)、[环球音乐读取说明](https://www.universal-music.co.jp/hearts2hearts/news/2025-10-21-2/) |

- 店铺特典独立成节，记录 SMTOWN &STORE 的 Photobook Special Gift 与 SMini Lucky Draw，以及日本地区的四店自拍卡和五渠道抽选序列号。盒内随机池与活动赠品分别按商品页的条件记录。[Photobook 活动](https://smtownandstore.com/product/special-gift-event-hearts2hearts-the-1st-mini-album-focus-photobook-ve/27571/)、[SMini 活动](https://smtownandstore.com/product/detail.html?product_no=27647)、[日本限定特典](https://www.universal-music.co.jp/hearts2hearts/news/2025-10-21-2/)
- 三个指定版本的盒内清单均有官方规格。本次范围为这三版及已核的渠道特典，Heart Locket 和其他店铺批次留待扩充。
- `pnpm build` 通过。Chrome 1440 和 390 px 下通过专辑深链、三版展开、键盘展开、渠道特典及无横向溢出检查。其他发行仍显示简版版本清单。

## 08 RUDE! 发行版本小史

2026-12-02 复用 01 的专辑曲目署名和发行关系展示。在原版内页按先后链接到后续发行资料，另外在日语版和 Remix 内页标明原曲、曲序及收录作品。

| 官方曲名 | 首次发行与后续收录 | 作词、作曲与编曲 |
| --- | --- | --- |
| RUDE! | 2026.02.20 韩语数位单曲，2026.06.22 收录为《Lemon Tang》数字版第 6 首。[原版公告](https://www.universal-music.co.jp/hearts2hearts/news/2026-02-18/)、[收录曲目](https://www.universal-music.co.jp/hearts2hearts/products/uu1aa-01089/) | 作词 박태원 / danke / 이형석。作曲 Sebastian Thott / Maya Rose / Arineh Karimi，编曲 Sebastian Thott。[Genie 逐曲署名](https://www.genie.co.kr/detail/albumInfo?axnm=87287901) |
| RUDE! (Japanese Ver.) | 2026.03.18 日语数位单曲，后收录为《ICONIC HEART》第 3 首。2026.08.10 数字发行，2026.08.12 发行实体 CD。[首发](https://hearts2heartsofficial.jp/discography/rude_japan/)、[数字收录](https://music.bugs.co.kr/album/4153263?wl_ref=list_ab_01)、[实体收录](https://www.universal-music.co.jp/hearts2hearts/products/upch-80640/) | 原词 Park taewon / danke / Hyungsuk Lee，日语词 Miri / YAGO。作曲 Sebastian Thott / Maya Rose / Arineh Karimi，编曲 Sebastian Thott。[Bugs 逐曲署名](https://music.bugs.co.kr/album/4143410?wl_ref=list_ab_01) |
| RUDE! (Silly Silky Remix) | 2026.03.27 发行，为《iScreaM Vol.39 : RUDE! Remixes》第 1 首。 | 沿用韩语词曲署名，编曲与编程 Silly Silky，混音 IMLAY / Silly Silky，母带 IMLAY。[Melon 逐曲制作名单](https://www.melon.com/album/detail.htm?albumId=13105373) |
| RUDE! (yunji Remix) | 2026.03.27 发行，为同张混音单曲第 2 首。 | 沿用韩语词曲署名，编曲、编程与混音 yunji，母带 박경선 @Boost Knob。[Melon 逐曲制作名单](https://www.melon.com/album/detail.htm?albumId=13105373) |

- 四首的作词、作曲、编曲及收录关系均已核实。日语版以官方日本发行日为准。实体内页及各平台录音标识（ISRC）待核查，未判断各次收录的母带是否相同。
- `pnpm build` 通过。Chrome 1440 和 390 px 下测试 `/albums?release=rude`、`/albums?release=rude-jp` 和 `/albums?release=rude-remixes`，核对四首曲名、来源链接、署名和发行关系。复查三个弹窗关闭后回到列表，以及其他发行的原简版曲目。

## 2026-12-02 歌词收录

收录 18 首歌的 21 个正式演唱版本。按页面首选展示方式统计，站内全文 0、官方嵌入 2、站外可读 19、待补 0。两项官方嵌入也提供独立的 Bugs 文字歌词链接。本站尚未取得歌词全文刊载许可。Bugs、Melon 与歌ネット的下列曲目页均在无登录会话中核对到正文，各地区的访问情况仍待实地复测。

| # | 曲目 | 版本 | 展示方式 | 已核对来源 | 核对日期 |
| --- | --- | --- | --- | --- | --- |
| 1 | The Chase | 原版 | 官方嵌入 | [YouTube 官方歌词视频](https://www.youtube.com/watch?v=80-Q7b1qaFg) · [Bugs](https://music.bugs.co.kr/track/6290027?wl_ref=list_tr_08_chart) | 2026-12-02 |
| 2 | Butterflies | 原版 | 官方嵌入 | [YouTube 官方卡拉 OK 歌词视频](https://www.youtube.com/watch?v=baEB2UduZ_M) · [Bugs](https://music.bugs.co.kr/track/6290028?wl_ref=list_tr_08_mab) | 2026-12-02 |
| 3 | STYLE | 原版 | 站外可读 | [Bugs 单曲版](https://music.bugs.co.kr/track/6316614?wl_ref=list_tr_08_ab) | 2026-12-02 |
| 4 | Pretty Please | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6351094?wl_ref=list_tr_08_ab) | 2026-12-02 |
| 5 | FOCUS | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6363774?wl_ref=list_tr_08_mab) | 2026-12-02 |
| 6 | Apple Pie | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6363775?wl_ref=list_tr_08_ab) | 2026-12-02 |
| 7 | Flutter | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6363776?wl_ref=list_tr_08_mab) | 2026-12-02 |
| 8 | Blue Moon | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6363777?wl_ref=list_tr_08_ab) | 2026-12-02 |
| 9 | RUDE! | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6426604?wl_ref=list_tr_08_ar) | 2026-12-02 |
| 10 | Lemon Tang | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6480884?wl_ref=list_tr_08_chart) | 2026-12-02 |
| 11 | 15-LOVE | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6480885?wl_ref=list_tr_08_ab) | 2026-12-02 |
| 12 | Baby Steps | 原版 | 站外可读 | [Melon](https://www.melon.com/song/detail.htm?songId=602313596) | 2026-12-02 |
| 13 | heart emoji (♡) | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6480887?wl_ref=list_tr_08_ab) | 2026-12-02 |
| 14 | Secret Recipe | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6480888?wl_ref=list_tr_08_ab) | 2026-12-02 |
| 15 | ICONIC HEART | 日语原版 | 站外可读 | [歌ネット](https://www.uta-net.com/song/397441/) | 2026-12-02 |
| 16 | Moonride | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6506509?wl_ref=list_tr_08_ab) | 2026-12-02 |
| 17 | Candy Box Lover | 日语原版 | 站外可读 | [Melon](https://www.melon.com/song/detail.htm?songId=603348000) | 2026-12-02 |
| 18 | Next Chapter | 原版 | 站外可读 | [Bugs](https://music.bugs.co.kr/track/6512360?wl_ref=list_tr_08_ab) | 2026-12-02 |
| 19 | RUDE! (Japanese Ver.) | 日语版 | 站外可读 | [歌ネット](https://www.uta-net.com/song/389850/) | 2026-12-02 |
| 20 | Lemon Tang (Japanese Ver.) | 日语版 | 站外可读 | [歌ネット](https://www.uta-net.com/song/397440/) | 2026-12-02 |
| 21 | ICONIC HEART (Korean Version) | 韩语版 | 站外可读 | [Melon](https://www.melon.com/song/detail.htm?songId=603284438) | 2026-12-02 |

- 两支视频均由 Hearts2Hearts 官方频道发布，YouTube 的 oEmbed 响应返回对应视频的 iframe。展开后创建 iframe，收起时卸载。原始视频与文字歌词链接始终可在展开内容中使用。
- Pages 子路径下，用无头 Chrome 对照 15 个发行的专辑弹窗与回归专题。Pretty Please、RUDE! 和日语版的重复收录共用同一条来源，异语版跳转不同页面。《FOCUS (Remixes)》末尾的原版 FOCUS 有歌词链接，11 首混音和 Next Chapter 纯伴奏保留普通曲目行。
- 在 320、360 和 390 px 模拟视口下检查两种主题、Enter 展开、空格收起，以及长文本示例的分段与换行。阻断播放器后，可用键盘打开原视频链接。Esc 从展开状态关闭专辑弹窗后，焦点返回对应封面。`pnpm build` 与 `pnpm build:pages` 通过。

## 已完成

- 全站内置缩略图统一为 720px。包含 48 张成员原比例图、48 张照片墙裁切图和 17 张团照及封面。已移除旧缩略图目录，两种构建通过，浏览器复查首页、成员列表及时期切换、成员详情、回归专题、专辑列表和照片墙。

- 站点骨架：路由、主题切换、导航、404
- 首页：Hero、成员、发行、最近重温、官方矩阵
- 成员列表与详情（6 套定妆照切换、相关直拍/照片、相邻成员）
- 专辑页（年份筛选、发行详情弹窗）与时间线（含回归专题 `/timeline/:releaseId`）
- 资料页：大事记、Variety 团综、官方应援设定与链接
- 行程日历 `/archive` 内嵌组件（月份/类别/搜索筛选，标注来源）
- 收藏页：新增/编辑/删除、喜欢/置顶、搜索筛选、图片灯箱、IndexedDB 持久化
- 备份页：导出、导入校验、预览与 merge/replace；格式 v2 兼容 v1
- `.github/workflows/pages.yml` 部署与 `README.md`
- 补齐全部 15 张发行封面（含 3 张混音发行）并更换网页品牌标识与 favicon 为 H2H 官方 S2 四叶草徽标
- 成员照片 WebP 优化：
  - `pnpm optimize:photos` 生成全员六套时期的 WebP。卡片及详情分别使用缩略图与高清图，原图路径兼容收藏备份及 GitHub Pages。
  - 实现 `useCoordinatedPhotoSet`：点击即时反馈与保留旧图、可见卡片并发 `decode()` 后统一切换、屏幕外懒加载、单张失败占位、连续快速点击仅应用最后一次选择
  - 已验证两种构建、Pages 子路径加载与成员详情刷新。
- 网站优化 01 照片墙缩略图：
  - 按条目原图路径映射缩略图和灯箱版本，兼容旧 `/media/lemon-*.jpg` 引用。灯箱的「查看原图」、序号和方向键验证通过，外链及 Blob 仍使用各自来源。
  - 补测通过：v1 旧路径可预览，v2 旧路径可合并，未知本地图片路径会被拒绝。Pages 刷新后，同时保存上传文件与预置路径的条目在列表、灯箱和「查看原图」均使用上传文件。
  - 已通过 `pnpm build`、`pnpm build:pages`，并在根路径与 `/hearts2hearts-fan-archive/` 子路径确认刷新后图片可见
- 网站优化 02 资料入口与移动导航：
  - 资料页首屏提供大事记、团综、行程、应援与渠道四个可分享分区。首页通过「资料」两次操作进入团综或行程，旧 `/archive` 和 `/archive#calendar` 可直达。
  - 紧凑页头保留品牌返回首页与主题按钮，直拍、照片墙、备份集中在「收藏」。两个构建的 360、390、700、768、1440 px 验收均通过，受测路由的横向溢出为 0 px，全部导航入口可用键盘到达，Esc 关闭菜单后焦点回到按钮。
  - `pnpm build`、`pnpm build:pages` 均通过。独立 Chrome 实测根路径与 Pages 子路径，团综、行程深链可在新标签页打开和刷新，分区支持前进后退。播放列表链接打开预期的 YouTube 地址，行程可用键盘切换月份。
- 网站优化 03 换设备恢复个人收藏：
  - 保留普通合并和确认替换，新增换设备迁移。预览区分新增、相同和同 ID 差异，展示本地与备份版本。「最近重温」冲突可独立选择，收藏计数区分预置与个人新增。
  - 独立 Chrome 中，v1 迁移新增 1 项、更新 3 项。v2 迁移新增 1 项、更新 2 项、保留 2 项本地差异，与预览一致。核对喜欢、置顶、备注、上传图片字节、本地独有条目与重温保存。
  - 已验证重复导入、取消、写入中止后回滚与重试、双标签页冲突、确认替换及 v9 数据升级。根路径和 Pages 子路径产物均通过浏览器验收，`pnpm build`、`pnpm build:pages` 均通过。
- 网站优化 04 行程日历与生日规则：
  - 指定月份的年度活动显示所选年份的日期，全部月份单列周年日期。普通活动保留实际日期、时间、时区与出处。筛选覆盖全部记录，按月分组并每批展示 30 条。
  - 独立 Chrome 实测 2026 年 12 月显示 JUUN、A-NA 的生日，全部月份搜索 Birthday 匹配八位成员各一次。全部 1,876 条首批渲染 30 条，加载到末尾无遗漏或重复。零结果可清除筛选。
  - `pnpm build`、`pnpm build:pages` 通过。两种构建均验证了 390 px 视口、首尔时间默认月份及快照回退、资料入口和行程分享链接刷新。
- 网站优化 05 专辑弹窗与浏览器返回：
  - 从封面打开详情会新增历史项。浏览器后退、关闭按钮和 Esc 均回到原年份、滚动位置和封面焦点，前进可重开详情。直接打开分享链接时，关闭留在专辑列表。
  - `pnpm build`、`pnpm build:pages` 均通过。独立 Chrome 实测根路径与 Pages 哈希路由，覆盖 2025 年 FOCUS、连续打开两张封面、刷新、回归专题跳转和新标签直达。
- 网站优化 06 手机收藏筛选与卡片操作：
  - 手机搜索与筛选同排，成员、回归、仅看喜欢和排序可展开并一键重置，卡片从「更多」进入置顶、编辑和删除。
  - 390 px 同数据照片墙首图顶部从 565 px 提前至 427 px，首排标题从 722 px 提前至 584 px。360 px 验证深浅主题、弹窗边界和焦点回归，回归桌面筛选、成员与回归深链、照片灯箱滑动及收藏写入。
  - `pnpm build`、`pnpm build:pages` 通过，根路径及本地 Pages 子路径均完成 Chrome 验收。
- 网站优化 07 首页回访入口与新粉观看路线：
  - 首页封面明确标注 RUDE! 时期和发行日期，新增「最近发行」入口直达 Next Chapter。JIWOO 页提供一支 M2 官方直拍，FOCUS 专题按 MV、练习室、录音幕后展示三步及观看理由。
  - 资料、行程、收藏和备份改用中文主标题并保留英文展示字。`pnpm build`、`pnpm build:pages` 通过，根路径和本地 Pages 子路径均在 Chrome 完成 360、1440 px 深浅主题、标题换行和链接验收。
- 网站优化 09 首页主图与收藏按需读取：
  - 首页 RUDE! 主图从 1,036,727 B 降至 32,172 B（390 px 视口、DPR 2）或 97,384 B（1440 px 视口、DPR 2），每次只请求一个合适尺寸。保留相框、裁切和替代文本。
  - 在 200 条含图收藏中，首页从读 200 条降至 2 条，JIWOO 详情从 200 条降至 8 条。已验证编辑重温、图片显示、v9/v10 升级、空库和已删除引用。
  - `pnpm build`、`pnpm build:pages` 通过，根路径与本地 Pages 子路径均完成 Chrome 验收。
- 网站动效 01 首页、定妆照和照片墙灯箱。
  - 首页相框与标题只在本次载入后首次进入时入场。成员定妆照沿用解码后切换，可见照片以 240 ms 交叠，屏幕外沿用懒加载。
  - 照片墙灯箱沿触发卡片展开和收回，支持中途关闭、不可见时淡出和焦点恢复。三处动效遵循系统「减少动态效果」设置。
  - 两种构建均通过无头 Chrome 验收。覆盖限速、连续切图、失败占位、鼠标、键盘和模拟触屏。切图与灯箱交互已有性能录制。
- 网站动效 02 全息小卡、专辑抽封和时间线显影。
  - 首页相框扫光，八张成员卡按视口散开，鼠标移动带动卡面倾斜与反光。成员详情翻正入场，回归专题以虹彩揭幕。
  - 专辑封面跟随触发卡抽出和收回，保留年份、滚动、焦点和历史。回归时间线与大事记逐条显影，按 ID 记住已展示内容。
  - 根路径和 Pages 构建均通过 Chrome 的 1440 px 与 390 px 验收。覆盖深浅主题、触屏滚动、键盘、深链及「减少动态效果」。

## 2026-12-02 发布交接

### 当前进度

- 站内生成的 720px 缩略图共 113 张，覆盖原比例成员卡、照片墙裁切图、团照、专辑封面及本地直拍封面。旧 480px WebP 已移除。外链与上传图片沿用来源文件。
- 六处全息展示动效已接入。首页扫光、成员卡散开、肖像翻正、专辑抽封、两处时间线显影与回归专题揭幕复用已有照片和封面。
- 专辑封面从触发卡飞入弹窗，关闭或按 Esc 时收回。原卡不在视口时内页就地淡出。浏览器历史、分享链接、年份筛选、滚动和焦点沿用现有路由。
- 本次发布包含站点功能优化、两轮动效与 720px 缩略图，完成记录见 [已完成](#已完成)。

### 验收结果

- 两种构建通过，源目录与构建产物均核对了 113 张 720px 缩略图。本地浏览器验证成员列表及切换 FOCUS、首页、成员相关照片、回归专题、专辑和照片墙，均使用新版内置缩略图。
- `pnpm build`、`pnpm build:pages` 均通过。Windows 无头 Chrome 158 在根路径浅色与 Pages 子路径深色下分别覆盖 1440 px 桌面、390 px 触屏模拟，检查了专辑弹窗的两种布局。
- 验证首页首次开场、滚动散牌、鼠标倾斜、触屏纵滑与点入、相邻成员入场和连续切图。两处时间线通过跳转至末尾、回看、筛选回退及焦点直显检查。
- 验证专辑中途 Esc 收回、连续打开不同封面、离屏淡出、前进后退、深链刷新和焦点恢复。回归专题深链刷新及减少动态效果初始与切换场景通过。

## 成员详情与组合资料页

2026-12-02 移除成员详情桌面照片的 `570px` 高度上限。当前照片、切换中的旧照和加载失败占位均铺满左列。成员详情隐藏「出道日期」。组合资料页复用成员档案、专辑与单曲、回归时间线的页首标题样式。

- `pnpm build` 与 `git diff --check` 通过。Chrome 在 `1440px` 核对八位成员的照片底边、生日及出道日期栏。JIWOO 的 Lemon Tang 竖图与 The Chase 横图切换时两层照片重合，两张截图中脸部完整可见。模拟 STYLE 图片失败后，占位铺满左列，切回正常图片成功。
- Chrome 在 `681px` 保持双栏，在 `680px` 切换为上下排列，在 `390px` 核对横竖照片和资料堆叠。`1440px` 和 `390px` 均核对四页的页首样式及资料页四个分区。《The Chase》在专辑详情和回归时间线均保留 `2025.02.24`。

## 2026-12-02 成员页与只读媒体集成

- Gemini 的 48 条活动与站长媒体目录，以及 Sol 的成员照片布局与组合资料页标题已在主线集成。成员资料隐藏出道日期，发行时间线保留出道日。
- 根路径和 Pages 构建通过。在本地 Pages 子路径逐页核对八位成员的条目数、日期倒序和来源链接；检查桌面照片铺满、时期切换、图片加载失败及恢复。在 1440、681、680、390 px 复测 YE-ON 标题，移除标题容器的裁切后，截图与允许文字完整绘制的对照一致。
- 核对 26 条直拍、51 张照片、日期排序、成员筛选与灯箱，以及旧备份和添加链接。隔离 Chrome 中预置的旧收藏记录在浏览后仍可读取，页面没有打开或删除该数据库。
- 在 15 个发行的专辑详情和回归专题比对歌词入口与链接，覆盖 21 个录音版本。本轮浏览器验收使用桌面 Chrome 和模拟视口。
