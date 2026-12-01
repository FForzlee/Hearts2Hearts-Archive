# HANDOFF.md — 交接状态

更新时间：2026-12-01

## 当前进度

- 已完成 `MEMBER-PHOTO-OPTIMIZATION.md` 成员照片 WebP 双尺寸优化与加载体验升级：
  - 新增 `scripts/optimize-member-photos.mjs` 及 `package.json` 中的 `pnpm optimize:photos`（`devDependencies` 引入 `sharp 0.35.6`，理由：为保证本地可重复生成双尺寸 WebP 且本机无 Python/Pillow/ImageMagick，仅开发脚本使用，不进入前端打包产物）。
  - 生成 8 成员 × 6 时期 480px 与 1200px WebP（`public/media/members/{480,1200}/*.webp`）：6 时期共 48 张原图从 `96.28 MiB` 压缩至 480px 合计 `1.40 MiB`（`Lemon Tang` 8 张 `493.8 KiB`，`FOCUS` 8 张 `187.9 KiB`）、1200px 合计 `7.92 MiB`。
  - `src/data.ts` 新增 `resolveMediaUrl` 与 `memberPhotoVariant`；`src/memberPhotos.ts` 实现 `useCoordinatedPhotoSet`（立即显示加载反馈、保留旧图、可见卡片 `decode()` 后统一切换、防连续点击竞态、单张失败记录）；`src/ui.tsx` 与 `src/Pages.tsx` 已接入，`src/styles.css` 新增加载状态样式。
- 构建与浏览验证已通过：
  - `pnpm build` 与 `pnpm build:pages` 均零报错通过。
  - 根路径（`:5173`）与 GitHub Pages 子路径（`:4173/hearts2hearts-fan-archive/`）均已浏览器实测：列表请求 `members/480/*.webp`（`FOCUS` 8 张传输 `192,448 B`、`Lemon Tang` 8 张传输 `505,646 B`）、详情页请求 `members/1200/*.webp`、`#/members/jiwoo` 刷新正常、`/gallery` 保留原图 `/media/...` 路径、快速连点与移动端视口（`375x812`）正常。

## 未完成

- 本次自动化浏览器沙盒不支持 CDP `Slow 4G` 限速与 `page.route()` 单张 404 拦截，这两项边界若需严格实测可在本地 Chrome DevTools 人工点验。

## 已知问题

- `public/media/` 仍保留原始 jpg/png（约 96 MiB）以保证照片墙与旧备份 `/media/...` 路径兼容，整体仓库媒体体积较大，后续如有需求可单独评估是否优化照片墙原图。

## 下一步

1. 若移动端后续需要进一步提速，再评估按悬停/聚焦低优先级预取；当前缩略图单组已 < 500 KiB，暂无需预取。
2. 新功能开发继续沿用 `AGENTS.md` 规范，每次修改后同步运行 `pnpm build` 与 `pnpm build:pages`。
