# PROJECT.md — 项目说明

## 需求

Hearts2Hearts 粉丝档案站：成员资料、专辑与单曲资料库、逐曲歌词入口、回归专题、大事记、团综与官方链接、行程日历、个人收藏（含图片本地存储）及备份导入导出。纯前端、中文界面、深浅双主题、桌面与移动端适配，静态托管于 GitHub Pages。

## 技术栈

React 19 + TypeScript 5.8（`strict`）+ Vite 6 + react-router-dom 7；图标 lucide-react；字体 @fontsource（Instrument Serif 标题、Manrope 正文）；pnpm；Node 22+；`sharp`（仅作为 `devDependency` 用于本地脚本生成 WebP，不进入前端构建产物）。无状态管理库、无 UI 框架、无测试框架；资料内置于 `src/`，收藏存 IndexedDB。

## 命令

| 命令 | 作用 |
| --- | --- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 开发服务器 127.0.0.1:5173 |
| `pnpm optimize:photos` | 生成 720px 缩略图与 1200px 成员大图；加 `--gallery-only` 只重建照片墙裁切图和其他内置缩略图 |
| `pnpm build` | `tsc --noEmit` 后构建到 `dist/`（根路径） |
| `pnpm build:pages` | 同上，本地默认路径为 `/Hearts2Hearts-Archive/`，GitHub Actions 读取 Pages 配置 |
| `pnpm preview` | 预览构建产物 127.0.0.1:4173（Pages 构建可加 `-- --mode pages`） |

推送到 `main` 触发 `.github/workflows/pages.yml` 部署 GitHub Pages。

## 目录结构

```
src/
  App.tsx              路由、主题切换、页头与导航
  main.tsx             入口，根路径使用 BrowserRouter，Pages 使用 HashRouter
  Pages.tsx            首页、成员列表/详情、专辑、时间线、404
  AlbumDetails.tsx     专辑内页与封面抽出、收回动效
  ReleaseTracks.tsx    专辑内页与回归专题共用的曲目和歌词入口
  CollectionPage.tsx   收藏页（CRUD、筛选、编辑器、灯箱）
  BackupPage.tsx       备份导出与导入
  ArchiveExtras.tsx    回归专题页、资料页（大事记/团综/官方矩阵）、最近重温
  CalendarSchedule.tsx 行程日历（懒加载）
  memberPhotos.ts      成员时期切换预加载、解码与防竞态 Hook
  motion.ts            成员卡与时间线的视口揭示和焦点回退
  ui.tsx               通用组件（Photo、Modal、灯箱、MemberCard 等）
  data.ts              成员/发行/歌词版本/大事记/团综/链接等静态资料
  milestones.ts        大事记追加条目
  h2hCalendarEvents.json 行程快照
  collection.ts        IndexedDB 收藏与偏好
  backup.ts            备份格式与校验
  styles.css           全站样式与主题变量
public/media/          照片原图、成员 WebP、照片墙 gallery-720、RUDE! 首页团照双尺寸 WebP
scripts/optimize-member-photos.mjs  成员定妆照和照片墙 WebP 生成脚本
.github/workflows/pages.yml   Pages 部署
```

## 设计风格

紫调「archive / scrapbook」：纸感浅底、胶带与星形装饰、Instrument Serif 大标题配 Manrope 正文、圆角卡片与细边框、克制动效。深色主题由 `:root[data-theme="dark"]` 覆盖同一批 CSS 变量（`--bg`、`--accent` 等），主题存 `localStorage` 键 `hearts2hearts-theme`，默认跟随系统。响应式断点集中在 `styles.css`；交互须可键盘操作（`focus-visible`、`<dialog>`、灯箱方向键）。

首页团照在本次载入后首次进入首页时入场，定妆照在可见图片解码后交叠淡入，照片墙灯箱依照打开它的卡片位置展开和收回。三处动效遵循系统「减少动态效果」设置。

全息小卡使用珍珠紫、青蓝和玫粉虹彩。首页相框扫光，成员卡随滚动散开并随鼠标轻倾，肖像入场后可继续切换时期。专辑内页从封套抽出，回归专题主图以虹彩揭幕，两处时间线逐条显影。系统「减少动态效果」下直接显示完整内容和静态卡边。

## 重要决策

- 收藏与偏好完全本地：条目在 IndexedDB `hearts2hearts-archive`（v11，stores `entries`、`preferences`），主题与所选定妆照用 localStorage；无后端、无账号。
- 备份为单文件 JSON（format `hearts2hearts-archive` v2，兼容 v1，上限 100 MB），上传图片以 base64 内嵌。导入提供合并、换设备迁移、确认替换。迁移自动更新未编辑的预置条目，其余差异默认保留本地，可逐项选用备份。
- 预览与写入共用恢复方案。收藏条目、「最近重温」和修订标记在同一 IndexedDB 事务中写入，其他标签页改动后需重新核对预览。
- 图片统一放 `public/media/`，经 `import.meta.env.BASE_URL` 拼接，保证 Pages 子路径可用。
- 资料页沿用 `/archive`，以 `?section=milestones|variety|calendar|channels` 分享分区，默认显示大事记，旧 `/archive#calendar` 仍可打开行程。页头的收藏菜单集中直拍、照片墙与备份入口。
- 专辑列表的 `year` 和详情弹窗的 `release` 使用查询参数。点击封面创建可前进、后退的详情历史项，关闭恢复封面焦点与列表滚动位置。直接访问详情链接时，关闭在当前历史项显示列表。
- 同一演唱录音跨发行复用歌词条目，官方异语版分别关联，混音和纯伴奏保留普通曲目行。全文须有明确的本站刊载许可，官方歌词嵌入在展开时加载，并同时提供原始视频和逐曲阅读入口。
- 行程日历用 JSON 快照（来源 h2hcalendar.com），进入行程分区时懒加载。按首尔时间选默认月份，快照无该月时回退至快照月。年度活动在指定月份投影到该年，跨月单列周年日期。筛选覆盖完整快照，按月分组并每批展示 30 条。
- Phase 2 追加内容集中在整页组件，不回改既有页面结构。
- 成员卡、相关收藏、内置团照与封面的缩略图使用 720px WebP。照片墙的成员照片使用按卡片比例裁切的 720px 版本。成员详情和成员照片灯箱使用 1200px，条目及备份沿用原图路径。外链与上传图片使用其来源提供的文件。
- 手机收藏页默认折叠筛选，入口显示成员、回归和仅看喜欢的已选条件数。卡片直接提供喜欢，置顶、编辑、删除集中在「更多」操作弹窗中。
- 首页从内置发行资料按发行日期选出最近一项。成员直拍精选和专题观看理由集中在 `src/data.ts`，首批覆盖 JIWOO 与 FOCUS。资料、行程、收藏和备份使用中文主标题与英文展示字。
- 首页团照按显示尺寸选择 640 或 1280 px WebP，加载失败时使用原 JPG。最近重温按已选 ID 读取，进入编辑时才读取完整候选列表。成员详情用 `entries` 的 `by-member` 索引读取。
