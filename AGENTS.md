# AGENTS.md — AI 协作开发规范

本项目由 Codex、Antigravity、DeepSeek Harness 等 AI 在同一本地目录与 GitHub 仓库接力开发。所有 AI 必须遵守本文件。

## 一、开工前必读

按顺序读完根目录四份文档，再结合代码与 Git 状态恢复上下文：

1. `AGENTS.md`（本文件，规则）
2. `PROJECT.md`（需求、技术栈、结构、风格、决策）
3. `TASKS.md`（已完成/进行中/待完成）
4. `HANDOFF.md`（最近一次交接状态）

随后执行 `git status --short`、`git log --oneline -5`，并抽查 HANDOFF 提到的文件。文档与代码冲突时以代码和实际构成为准，并顺手修正文档。

## 二、代码修改原则

- 继承已有实现：先读相关文件再动手，禁止重复开发、整文件重写、无关重构或纯格式化改动。
- 需求不清或影响面大时先说明假设；单次只做收敛的一件事。
- 数据与展示分离：成员、发行、大事记、团综等资料写入 `src/data.ts`；新增里程碑写 `src/milestones.ts` 的 `additionalMilestones`，不内联散落。
- 样式集中在 `src/styles.css`，复用既有 CSS 变量与类名；不引入 UI 框架、状态管理库或新依赖（确需引入先在 `HANDOFF.md` 记录理由）。
- 媒体文件放 `public/media/`，代码内路径以 `/media/` 开头并经 `import.meta.env.BASE_URL` 处理，以兼容 GitHub Pages 子路径。
- 资料需可核验：事件与发行带来源链接，日期无依据不臆造，不使用未标注来源的图片。
- 提交前 `pnpm build`（含 `tsc --noEmit`）必须通过；涉及部署路径的改动再跑 `pnpm build:pages`。
- 不执行 `git push`、不改写历史、不新建分支或自动化调度，除非用户明确要求。

## 三、文档维护

- 任务完成或状态变化时立即更新 `TASKS.md` 与 `HANDOFF.md`；AI 额度可能随时中断，先写文档再收尾。
- `HANDOFF.md` 只保留最新状态（覆盖而非追加），不累积历史。
- 需求、技术栈、目录结构、设计风格、重要决策变化时同步 `PROJECT.md`。
- 四份文档使用简体中文（英文术语、命令、路径原样保留），简洁、无重复，总量控制在此规模。
- 新增页面、数据文件或命令时，同步更新 `PROJECT.md` 的目录结构与命令表。

## 四、上下文恢复检查表

- 开工：读四文档 → `git status` / `git log` → 读 HANDOFF「下一步」涉及的文件 → 确认未提交改动，避免覆盖。
- 收尾：更新 `TASKS.md` / `HANDOFF.md` → 写清未完成项与下一步 → 不 push。
