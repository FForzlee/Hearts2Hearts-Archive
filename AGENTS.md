# 协作规则

- 本地三工作树按 `../AGENTS.md` 分工选树。查看 `git status --short`，保留已有改动。已加载的规则无需重读。
- 小任务用 `rg` 直接搜索相关源码，修改前读命中的文件。接续、领取或排期任务时读 [HANDOFF.md](HANDOFF.md)，涉及架构或长期约束才查 [PROJECT.md](PROJECT.md)。历史验收按需查 [CHANGELOG.md](docs/CHANGELOG.md) 的对应章节。
- 日常检索沿用 `.ignore`。追溯方案时可用 `rg --no-ignore <关键词> docs/archive/plans`。
- 成员、日期、发行、活动与图片资料须有可核验的来源，缺项明确标注。事件与发行附来源链接，图片标注出处。复用既有实现，改动限定于任务范围。推送、改写历史、新建分支或调度须由用户明确要求。
- 纯文档改动检查链接、检索和 `git diff --check`。业务改动跑 `pnpm build` 并验收相关入口，涉及部署路径再跑 `pnpm build:pages`。
- 规则、当前状态或架构变化时，更新对应文档。阶段验收证据记入历史记录。
