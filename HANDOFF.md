# HANDOFF.md — 交接状态

更新时间为 2026-12-02。

## 当前进度

- 分支 `codex/content-gemini` 已完成两项改造（未提交，待审查/合并）：
  1. **成员个人与小分队活动年表补齐**：在 `src/data.ts` 的 `memberActivities` 从 19 条扩充至 48 条公开记录（截至 2026-12-02），覆盖主持、嘉宾出演、正式采访、小分队合作四类，补充了 2025-10-30《Workdol》爱宝乐园篇（JIWOO / A-NA / IAN）及 2025–2026 年各成员主持、电台、综艺与合作舞台。
  2. **站长维护媒体、访客只浏览**：
     - 新增 `src/mediaCatalog.ts`，集中维护 26 条舞台直拍与 51 张照片墙条目（直拍页、照片墙、成员详情和回归专题共用）。
     - 移除 `src/collection.ts`、`src/backup.ts`、`src/BackupPage.tsx`，停止访问旧 `hearts2hearts-archive` IndexedDB（不做本地自动清除）。
     - 移除添加链接、上传文件、编辑、删除、喜欢、置顶及首页「最近重温」；导航「收藏」改为「影像」，「直拍收藏」改为「舞台直拍」；`/backup` 重定向至 `/fancams`；旧 `?add=1` 链接清除 `add` 参数并保留成员/回归筛选。
     - 同步更新 `README.md` 与 `PROJECT.md`，说明以后在 `src/mediaCatalog.ts` 与 `public/media/` 维护直拍、照片和出处。

## 验收结果

- `pnpm build`（含 `tsc --noEmit`）与 `pnpm build:pages` 均通过。
- 浏览器桌面端（1440×900）与移动端（390×844）验收通过：
  - 八位成员详情页活动数量、倒序排列、同场成员与出处核对完成（JIWOO 19、CARMEN 11、YUHA 13、STELLA 9、JUUN 8、A-NA 17、IAN 16、YE-ON 6），1200px 肖像加载正常，无上传/编辑入口；注：`ye-on` 页 `<h1>` 标题在截图中左上略有裁切（既有样式表现）。
  - 首页无「最近重温」，顶栏与页脚无备份入口；`/timeline/focus` 无添加入口；`/fancams`（26 项）与 `/gallery`（51 项，720px 缩略图）筛选、排序、视频外链与灯箱（1200px）正常。
  - Pages 子路径（`http://127.0.0.1:4173/hearts2hearts-fan-archive/`）下 `#/backup` 跳转 `#/fancams`，`#/fancams?member=jiwoo&add=1` 保留成员筛选且无弹窗，图片加载正常。
  - 源码 `src/` 已无任何 `indexedDB` 或 `hearts2hearts-archive` 引用（旧 IndexedDB 注入测试因 `webview_browser` 沙箱禁用 `page.evaluate` 未在浏览器内注入，由静态检查确认完全隔离）。

## 下一步

- 审查未提交改动后提交，并按需合并至 `main`。
