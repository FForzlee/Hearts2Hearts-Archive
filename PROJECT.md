# PROJECT.md — 项目说明

## 需求

Hearts2Hearts 粉丝档案站：成员资料与活动年表、专辑与单曲资料库、回归专题、大事记、团综与官方链接、行程日历、舞台直拍与照片墙。纯前端、中文界面、深浅双主题、桌面与移动端适配，静态托管于 GitHub Pages。

## 技术栈

React 19 + TypeScript 5.8（`strict`）+ Vite 6 + react-router-dom 7；图标 lucide-react；字体 @fontsource（Instrument Serif 标题、Manrope 正文）；pnpm；Node 22+；`sharp`（仅作为 `devDependency` 用于本地脚本生成 WebP，不进入前端构建产物）。无状态管理库、无 UI 框架、无测试框架；所有资料与媒体目录内置于 `src/`，仅主题与定妆照时期偏好存 `localStorage`。

## 命令

| 命令 | 作用 |
| --- | --- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 开发服务器 127.0.0.1:5173 |
| `pnpm optimize:photos` | 生成 720px 缩略图与 1200px 成员大图；加 `--gallery-only` 只重建照片墙裁切图和其他内置缩略图 |
| `pnpm build` | `tsc --noEmit` 后构建到 `dist/`（根路径） |
| `pnpm build:pages` | 同上，`base=/hearts2hearts-fan-archive/` |
| `pnpm preview` | 预览构建产物 127.0.0.1:4173（Pages 构建可加 `-- --mode pages`） |

推送到 `main` 触发 `.github/workflows/pages.yml` 部署 GitHub Pages。

## 目录结构

```
src/
  App.tsx              路由、主题切换、页头与导航
  main.tsx             入口，根路径使用 BrowserRouter，Pages 使用 HashRouter
  Pages.tsx            首页、成员列表/详情、专辑、时间线、404
  AlbumDetails.tsx     专辑内页与封面抽出、收回动效
  CollectionPage.tsx   舞台直拍与照片墙只读浏览页（筛选、搜索、灯箱）
  mediaCatalog.ts      站长维护的舞台直拍与照片墙静态目录
  ArchiveExtras.tsx    回归专题页、资料页（大事记/团综/行程/渠道）
  CalendarSchedule.tsx 行程日历（懒加载）
  memberPhotos.ts      成员时期切换预加载、解码与防竞态 Hook
  motion.ts            成员卡与时间线的视口揭示和焦点回退
  ui.tsx               通用组件（Photo、Modal、灯箱、MemberCard 等）
  data.ts              成员/发行/大事记/团综/链接等静态资料
  milestones.ts        大事记追加条目
  h2hCalendarEvents.json 行程快照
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

- 站长维护媒体、访客只浏览：舞台直拍与照片墙数据集中在 `src/mediaCatalog.ts`，直拍页、照片墙、成员详情和回归专题共用同一份静态目录；停止访问旧 IndexedDB（`hearts2hearts-archive`），不做本地数据自动清除；主题与所选定妆照用 localStorage；无后端、无账号。
- 图片统一放 `public/media/`，经 `import.meta.env.BASE_URL` 拼接，保证 Pages 子路径可用。
- 资料页沿用 `/archive`，以 `?section=milestones|variety|calendar|channels` 分享分区，默认显示大事记，旧 `/archive#calendar` 仍可打开行程。页头的「影像」菜单集中舞台直拍与照片墙入口；旧 `/backup` 链接跳转到 `/fancams`，旧 `?add=1` 链接保留成员或回归筛选并直接浏览。
- 专辑列表的 `year` 和详情弹窗的 `release` 使用查询参数。点击封面创建可前进、后退的详情历史项，关闭恢复封面焦点与列表滚动位置。直接访问详情链接时，关闭在当前历史项显示列表。
- 行程日历用 JSON 快照（来源 h2hcalendar.com），进入行程分区时懒加载。按首尔时间选默认月份，快照无该月时回退至快照月。年度活动在指定月份投影到该年，跨月单列周年日期。筛选覆盖完整快照，按月分组并每批展示 30 条。
- Phase 2 追加内容集中在整页组件，不回改既有页面结构。
- 成员卡、相关媒体缩略图、内置团照与封面使用 720px WebP。照片墙的成员照片使用按卡片比例裁切的 720px 版本。成员详情和成员照片灯箱使用 1200px，外链视频封面使用其来源提供的图片。
- 手机影像页默认折叠筛选，入口显示成员和回归的已选条件数。
- 首页从内置发行资料按发行日期选出最近一项。成员直拍精选和专题观看理由集中在 `src/data.ts`，首批覆盖 JIWOO 与 FOCUS。资料、行程、舞台直拍和照片墙使用中文主标题与英文展示字。
- 首页团照按显示尺寸选择 640 或 1280 px WebP，加载失败时使用原 JPG。
