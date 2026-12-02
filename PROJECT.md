# 项目地图

Hearts2Hearts 中文粉丝档案站，使用 React、TypeScript 和 Vite，静态托管在 GitHub Pages。收藏和偏好保存在浏览器本地，采用深浅双主题并适配移动端。

## 按任务查找

| 任务 | 源码入口 |
| --- | --- |
| 歌词、曲目与署名 | [data.ts](src/data.ts) 维护歌词来源、录音版本映射和发行数据，[ReleaseTracks.tsx](src/ReleaseTracks.tsx) 供专辑详情与回归专题共用。 |
| 专辑、回归专题与时间线 | [Pages.tsx](src/Pages.tsx) 显示专辑列表与时间线，[AlbumDetails.tsx](src/AlbumDetails.tsx) 处理详情弹窗和封面交互，[ArchiveExtras.tsx](src/ArchiveExtras.tsx) 渲染专题。 |
| 成员资料与照片 | [data.ts](src/data.ts) 维护成员与照片资料，[Pages.tsx](src/Pages.tsx) 显示成员列表及详情，[memberPhotos.ts](src/memberPhotos.ts) 处理定妆照切换与解码，[ui.tsx](src/ui.tsx) 提供图片和灯箱组件。图像生成见 [optimize-member-photos.mjs](scripts/optimize-member-photos.mjs)。 |
| 收藏、照片墙与备份 | [CollectionPage.tsx](src/CollectionPage.tsx) 处理收藏、筛选和灯箱，[collection.ts](src/collection.ts) 管理 IndexedDB、初始收藏和最近重温，[BackupPage.tsx](src/BackupPage.tsx) 提供导入导出及预览，[backup.ts](src/backup.ts) 维护备份格式与校验。 |
| 大事记、团综与行程 | [ArchiveExtras.tsx](src/ArchiveExtras.tsx) 是资料页入口，[data.ts](src/data.ts) 维护原始条目和团综资料，[milestones.ts](src/milestones.ts) 追加大事记，[CalendarSchedule.tsx](src/CalendarSchedule.tsx) 使用 [h2hCalendarEvents.json](src/h2hCalendarEvents.json) 行程快照。 |
| 路由与部署 | [App.tsx](src/App.tsx) 维护路由、导航与主题，[main.tsx](src/main.tsx) 选择路由器，[vite.config.ts](vite.config.ts) 设置资源基路径，[pages.yml](.github/workflows/pages.yml) 从 `main` 部署。 |
| 主题与动效 | [styles.css](src/styles.css) 集中维护主题、响应式和动效样式，[motion.ts](src/motion.ts) 处理成员卡与时间线的视口揭示及焦点回退。 |

## 长期约束

- 歌词按演唱录音复用，官方异语版分别映射，混音和纯伴奏保留普通曲目行。刊载全文须有明确的本站授权并标注署名。官方嵌入按展开加载，同时提供原视频与逐曲文字入口。
- 内置缩略图用 720px WebP，照片墙成员照片按卡片比例裁切，成员详情和成员照片灯箱用 1200px，收藏与备份沿用原图路径。外链及上传图片沿用来源文件。首页主视觉另有 640 和 1280px WebP，并以原 JPG 回退。
- 收藏数据库 `hearts2hearts-archive` 当前为 v11，包含 `entries` 和 `preferences`。单文件 JSON 备份格式为 v2，兼容 v1，上限 100 MB，上传图片以内嵌 base64 保存。恢复支持合并、换设备迁移及确认替换。迁移自动更新未编辑的预置条目，其余冲突默认保留本地。预览与写入共用方案，收藏、最近重温及修订标记同事务写入，其他标签页改动后重新核对预览。
- 根路径使用 BrowserRouter，Pages 使用 HashRouter，`/media/` 资源路径通过 `import.meta.env.BASE_URL` 适配子路径。资料分区用 `/archive?section=milestones|variety|calendar|channels`，默认大事记，保留旧 `/archive#calendar`。专辑保留 `year` 和 `release` 深链、弹窗历史及关闭后的滚动和焦点恢复。
- 行程进入分区时懒加载，按首尔时间选默认月份，缺月时回退至快照月。周年活动按所选年份投影，跨月视图单列，筛选覆盖完整快照并分批展示。
- 主题和所选定妆照保存在 localStorage。交互支持键盘，动效遵循系统的「减少动态效果」设置。保持纯前端架构，复用现有的组件和样式。
- 沿用现有 UI 和状态管理方案。确需引入框架、状态管理库或其他新依赖时，先在 [HANDOFF.md](HANDOFF.md) 记录理由。

命令及依赖见 [package.json](package.json)。历史验收见 [docs/CHANGELOG.md](docs/CHANGELOG.md)。
