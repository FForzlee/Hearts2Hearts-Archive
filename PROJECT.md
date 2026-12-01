# PROJECT.md — 项目说明

## 需求

Hearts2Hearts 粉丝档案站：成员资料、专辑与单曲资料库、回归专题、大事记、团综与官方链接、行程日历、个人收藏（含图片本地存储）及备份导入导出。纯前端、中文界面、深浅双主题、桌面与移动端适配，静态托管于 GitHub Pages。

## 技术栈

React 19 + TypeScript 5.8（`strict`）+ Vite 6 + react-router-dom 7；图标 lucide-react；字体 @fontsource（Instrument Serif 标题、Manrope 正文）；pnpm；Node 22+；`sharp`（仅作为 `devDependency` 用于本地脚本生成 WebP，不进入前端构建产物）。无状态管理库、无 UI 框架、无测试框架；资料内置于 `src/`，收藏存 IndexedDB。

## 命令

| 命令 | 作用 |
| --- | --- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 开发服务器 127.0.0.1:5173 |
| `pnpm optimize:photos` | 生成 8 成员 × 6 时期 480px/1200px WebP 定妆照 |
| `pnpm build` | `tsc --noEmit` 后构建到 `dist/`（根路径） |
| `pnpm build:pages` | 同上，`base=/hearts2hearts-fan-archive/` |
| `pnpm preview` | 预览构建产物 127.0.0.1:4173（Pages 构建可加 `-- --mode pages`） |

推送到 `main` 触发 `.github/workflows/pages.yml` 部署 GitHub Pages。

## 目录结构

```
src/
  App.tsx              路由、主题切换、页头与导航
  main.tsx             入口，挂载 BrowserRouter
  Pages.tsx            首页、成员列表/详情、专辑、时间线、404
  CollectionPage.tsx   收藏页（CRUD、筛选、编辑器、灯箱）
  BackupPage.tsx       备份导出与导入
  ArchiveExtras.tsx    回归专题页、资料页（大事记/团综/官方矩阵）、最近重温
  CalendarSchedule.tsx 行程日历（懒加载）
  memberPhotos.ts      成员时期切换预加载、解码与防竞态 Hook
  ui.tsx               通用组件（Photo、Modal、灯箱、MemberCard 等）
  data.ts              成员/发行/大事记/团综/链接等静态资料
  milestones.ts        大事记追加条目
  h2hCalendarEvents.json 行程快照
  collection.ts        IndexedDB 收藏与偏好
  backup.ts            备份格式与校验
  styles.css           全站样式与主题变量
public/media/          成员原图（jpg/png）与 members/{480,1200}/*.webp
scripts/optimize-member-photos.mjs  成员定妆照双尺寸 WebP 生成脚本
.github/workflows/pages.yml   Pages 部署
MEMBER-PHOTO-OPTIMIZATION.md  成员照片 WebP 优化计划
```

## 设计风格

紫调「archive / scrapbook」：纸感浅底、胶带与星形装饰、Instrument Serif 大标题配 Manrope 正文、圆角卡片与细边框、克制动效。深色主题由 `:root[data-theme="dark"]` 覆盖同一批 CSS 变量（`--bg`、`--accent` 等），主题存 `localStorage` 键 `hearts2hearts-theme`，默认跟随系统。响应式断点集中在 `styles.css`；交互须可键盘操作（`focus-visible`、`<dialog>`、灯箱方向键）。

## 重要决策

- 收藏与偏好完全本地：条目在 IndexedDB `hearts2hearts-archive`（v9，stores `entries`、`preferences`），主题与所选定妆照用 localStorage；无后端、无账号。
- 备份为单文件 JSON（format `hearts2hearts-archive` v2，兼容 v1，上限 100MB），图片可选 base64 内嵌；导入支持 merge/replace 并预览。
- 图片统一放 `public/media/`，经 `import.meta.env.BASE_URL` 拼接，保证 Pages 子路径可用。
- 行程日历用 JSON 快照（来源 h2hcalendar.com）而非运行时抓取，避免跨域与源站故障；组件用 `React.lazy` 拆分。
- Phase 2 追加内容集中在整页组件，不回改既有页面结构。
- 成员照片已按 `MEMBER-PHOTO-OPTIMIZATION.md` 完成双尺寸 WebP 优化：`MemberCard` 使用 `public/media/members/480/*.webp`（6 套全 48 张合计 1.40 MiB），`MemberPage` 使用 `public/media/members/1200/*.webp`，原图及 `/media/...` 路径保留供照片墙与旧备份兼容。
