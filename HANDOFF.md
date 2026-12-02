# HANDOFF.md — 交接状态

更新时间为 2026-12-02。

## 当前进度

- Sol 工作分支为 `codex/content-sol`，共享基线为 `2337b7d`。
- 01 已提交为 `edef12c`。《FOCUS》数字版五首歌的署名与《Pretty Please》发行关系可在 `/albums?release=focus` 查看。
- 02 已提交为 `d0692e0`。`/timeline/chase` 收录四场首周节目舞台，可查看播出日、上传日和带时间戳的画面看点。
- 06 已提交为 `b10ee15`。大事记收录《HEARTS 2 HOUSE》首尔两场、北美两站和雅加达站的当地日期、场馆及演后证据。
- 09 已提交为 `56abd07`。大事记将四首歌的九场打歌一位集中在 `src/milestones.ts`，补入节目榜单、官方结果片段和可定位的安可。
- 已把 Gemini 的 03 `7895cff` 和 04 `22b79bc` 合入 `codex/content-sol`。本次合并保留两个原提交，合并提交可作为 05 的接入基线。

## 验收结果

- 01 的 `pnpm build` 通过。Chrome 1440 和 390 px 下通过封面和深链打开、曲序、署名、来源、关闭及焦点恢复检查。《STYLE》简版曲目正常。五首歌三类署名齐全，实体内页页码待查。[署名核查表](docs/CHANGELOG.md#01-歌曲档案)
- 02 的 `pnpm build` 通过。Chrome 1440 和 390 px 下通过场次顺序、日期标签、正片地址、时间戳、原影音选录和 FOCUS 观看路线检查。看点依据正片时间轴预览帧，本地浏览器未稳定连续播放四支。 [舞台核查表](docs/CHANGELOG.md#02-舞台编年)
- 06 的 `pnpm build` 通过。Chrome 1440 和 390 px 下核对五场、类别筛选、当地日期、场馆和来源链接。[场次核查表](docs/CHANGELOG.md#06-hearts-2-house-现场档案)
- 09 的 `pnpm build` 通过。Chrome 1440 和 390 px 下核对获奖分类、九场唯一性、节目日期、安可入口及颁奖礼原条目。[按歌曲的核查表](docs/CHANGELOG.md#09-打歌一位记录)
- 01–04 集成后的 `pnpm build` 通过。Chrome 1440 和 390 px 复查 01 与 02；03 覆盖八位成员和一组跨页同场记录，04 核对 EP.0–EP.9 共十条、时间戳链接参数和其他简版团综。

## 待办

- Sol 依次交付 07、08。Gemini 接入 01–04 的合并提交后继续 05。
- 05 交回后运行 `pnpm build`、`pnpm build:pages`，验收五个入口并更新交接。所有提交保留在本地。
