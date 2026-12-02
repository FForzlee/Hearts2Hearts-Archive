# Hearts2Hearts · Fan Archive

使用 React 19、TypeScript 和 Vite 构建的纯前端中文粉丝档案站（静态托管于 GitHub Pages，无后端与账号系统）。涵盖首页、八位成员详情与活动年表、专辑曲目署名与发行关系、回归时间线与制作手记、资料中心（大事记、团综、行程、应援渠道）、舞台直拍、照片墙及深浅双主题。

## GitHub Pages

[线上档案站](https://fforzlee.github.io/Hearts2Hearts-Archive/)由 [GitHub 仓库](https://github.com/FForzlee/Hearts2Hearts-Archive)的 GitHub Actions 发布。推送到 `main` 后，工作流读取 Pages 路径，运行 `pnpm build:pages` 并发布 `dist`。

## 本地运行

需要 Node.js 22 或更高版本与 pnpm。

本地 `Hearts2Hearts-Archive` 下有三个共用 Git 历史的工作区。进入目标目录后运行下方命令。

| 目录 | 分支 |
| --- | --- |
| `main` | `main` |
| `gpt` | `codex/content-gpt` |
| `gemini` | `codex/content-gemini` |

```powershell
pnpm install
pnpm dev
```

打开 <http://127.0.0.1:5173/>。开发服务器只监听本机回环地址。运行 `pnpm build` 可执行 TypeScript 检查并生成 `dist/`。运行 `pnpm preview` 可在 <http://127.0.0.1:4173/> 查看构建结果。

## 维护直拍、照片与出处

本站的舞台直拍与照片墙采用**站长维护、访客只读浏览**模式，无浏览器本地上传、编辑或备份逻辑：

- **静态媒体目录**：在 `src/mediaCatalog.ts` 中维护 `fancamCatalog`（舞台直拍）与 `photoCatalog`（照片墙），按条目填写 `title`、所属 `member`（留空表示团体）、`date`、视频或出处链接 `url`、封面/图片路径 `imageUrl`、备注 `note` 与所属回归 `releaseId`。
- **成员活动年表与基础资料**：成员个人与小分队活动年表、发行、大事记与团综资料维护在 `src/data.ts` 与 `src/milestones.ts`。
- **本地图片资源**：新增图片放入 `public/media/`，运行 `pnpm optimize:photos` 生成 720px 缩略图与 1200px 成员大图后，在 `src/mediaCatalog.ts` 通过 `media(...)` 或 `/media/...` 引用即可（页面内会自动经 `import.meta.env.BASE_URL` 适配 GitHub Pages 子路径）。

时间线中的每项发行都有专题页，舞台直拍、照片墙、成员详情和回归专题共用 `src/mediaCatalog.ts` 中的同一份目录，支持按成员、回归时期筛选以及关键字搜索；照片大图灯箱支持方向键、左右滑动及上一张/下一张按钮。

## 实现方式

- **纯前端静态构建**：所有成员、活动年表、发行、大事记、团综、行程、舞台直拍与照片目录均作为静态数据打包进前端产物；图片通过 `scripts/optimize-member-photos.mjs`（`sharp`）预生成 720px / 1200px 等 WebP 变体，页面内 `/media/` 路径经 `import.meta.env.BASE_URL` 适配子路径部署。
- **路由与主题**：本地根路径使用 `BrowserRouter`，GitHub Pages 构建（`--mode pages`）切换为 `HashRouter`；深浅双主题由 CSS 变量驱动并随系统偏好初始化，持久化在 `localStorage`。

## 项目结构

- `src/main.tsx`、`src/App.tsx`：应用入口、Router 模式切换、顶栏导航（含「影像」菜单）与主题管理。
- `src/data.ts`、`src/milestones.ts`、`src/h2hCalendarEvents.json`：成员、活动年表、发行、大事记、团综、行程快照与官方链接等静态资料。
- `src/mediaCatalog.ts`、`src/CollectionPage.tsx`：站长维护的舞台直拍与照片墙静态目录、只读筛选搜索与大图灯箱。
- `src/Pages.tsx`、`src/AlbumDetails.tsx`：首页、成员列表与详情、专辑列表及弹窗抽拉动效与曲目署名展示。
- `src/ArchiveExtras.tsx`、`src/CalendarSchedule.tsx`：回归专题页与资料中心（大事记、团综分集、懒加载行程日历、应援渠道）。
- `src/memberPhotos.ts`、`src/motion.ts`、`src/ui.tsx`：成员定妆照切换预加载、视口揭示动效与通用 UI 组件。
- `src/styles.css`：全站样式、深浅主题变量、动效与响应式布局。
- `public/media/`、`scripts/optimize-member-photos.mjs`：原始媒体素材及 WebP 缩略图/裁切图生成脚本。

成员资料以 [Hearts2Hearts 日本官网](https://hearts2heartsofficial.jp/profile/) 为依据。发行和大事记列有各自的来源。成员照片可按回归时期查找，照片日期留给有确切依据的条目。直拍日期按节目播出或演出日期记录。团体和成员素材的权益归原权利方所有。
