# HANDOFF.md — 交接状态

更新时间为 2026-12-02。

## 当前进度

- GPT 与 Gemini 的 01–09 已合入 `main`，包含制作手记、舞台编年、实体配置与发行关系。
- 本地 `Hearts2Hearts-Archive` 下的 `main`、`gpt`、`gemini` 分别对应 `main`、`codex/content-gpt`、`codex/content-gemini`。
- GitHub 仓库为 `FForzlee/Hearts2Hearts-Archive`，Pages 由 `main` 发布。[线上档案站](https://fforzlee.github.io/Hearts2Hearts-Archive/)
- 专辑详情弹窗与回归专题共用曲目展示。18 首歌的 21 个正式版本均有逐曲歌词来源，其中官方嵌入 2、站外可读 19、站内全文 0、待补 0。两支官方视频旁均有文字歌词入口。
- 歌词来源和版本映射维护在 `src/data.ts`。完整的逐曲核对结果见[歌词收录验收](docs/CHANGELOG.md#2026-12-02-歌词收录)。

## 验收结果

- 迁移后，三个工作区的 `pnpm build` 通过。`main` 的 Pages 构建通过，并核对了默认路径和工作流传入路径下的资源 URL。

- 本地 main 合并提交为 `6d99577`，包含 GPT `7541dc4` 与 Gemini `03fe78e`。恢复未提交的歌词功能后，两个构建均通过。在 Pages 子路径用无头 Chrome 核对 16 个入口，覆盖九项内容、八位成员，以及专辑与回归专题的歌词和署名展示。
- 以下为此前的歌词专项验收记录。

- `pnpm build` 与 `pnpm build:pages` 均通过。本地 Pages 子路径下，15 个发行的两处曲目表一致，重复收录、异语版、混音盘中的原版和纯伴奏均已核对。
- 在 320、360 和 390 px 无头 Chrome 模拟视口中验证深浅主题、键盘展开与收起、模拟长文本换行、播放器阻断时打开备用链接，以及弹窗关闭后的焦点返回。

## 待办

- 逐曲来源无缺项。后续取得明确的原文刊载许可时，可按录音版本补充站内全文及署名。跨地区访问与真实移动设备的 YouTube 播放尚待复测。
