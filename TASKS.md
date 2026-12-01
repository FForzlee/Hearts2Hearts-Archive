# TASKS.md — 开发任务

## 已完成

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
- 成员照片 WebP 优化（按 `MEMBER-PHOTO-OPTIMIZATION.md`）：
  - 新增 `scripts/optimize-member-photos.mjs` 与 `pnpm optimize:photos`，生成 8 成员 × 6 时期 480px（总计 1.40 MiB）与 1200px（总计 7.92 MiB）共 96 张 WebP
  - `MemberCard` 接入 480px WebP、`MemberPage` 接入 1200px WebP，保留原图 `memberPhoto()` 与 `/media/...` 收藏备份路径，兼容 GitHub Pages `BASE_URL`
  - 实现 `useCoordinatedPhotoSet`：点击即时反馈与保留旧图、可见卡片并发 `decode()` 后统一切换、屏幕外懒加载、单张失败占位、连续快速点击仅应用最后一次选择
  - 已验证 `pnpm build`、`pnpm build:pages`、`/hearts2hearts-fan-archive/` 子路径加载与 `#/members/jiwoo` 刷新，以及 8 张缩略图合计远低于 1 MiB（`Lemon Tang` 505,646 B、`FOCUS` 192,448 B）

## 进行中

- 无

## 待完成

1. （可选）在桌面 Chrome DevTools 中开启 `Disable cache` + `Slow 4G` 限速及单张 404 拦截，补充人工实测记录
2. （可选）仅在移动端实测切换仍显慢时，再补充悬停/聚焦低优先级预取（当前未触发需求）
