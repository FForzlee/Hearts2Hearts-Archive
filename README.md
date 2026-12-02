# Hearts2Hearts · Fan Archive

使用 React、TypeScript 和 Vite 构建的粉丝网站。首页、八个成员详情页、专辑、回归时间线、直拍收藏、照片墙和两种主题均可独立访问。

## GitHub Pages

[线上档案站](https://fforzlee.github.io/Hearts2Hearts-Archive/)由 [GitHub 仓库](https://github.com/FForzlee/Hearts2Hearts-Archive)的 GitHub Actions 发布。推送到 `main` 后，工作流读取 Pages 路径，运行 `pnpm build:pages` 并发布 `dist`。

从本地网站迁移到线上网站时，在本地的「收藏备份」导出 JSON，再在线上网站导入并选择「换设备迁移」。收藏和偏好各自保存在访问该网站的浏览器里。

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

## 编辑收藏

在直拍收藏或照片墙选择添加，填写标题、成员、日期与来源。照片可通过图片链接添加，也可上传本地 JPG、PNG、WebP、GIF 或 AVIF，每张上限 12 MB。卡片上的按钮可以喜欢、编辑或删除条目。照片可点开大图。

收藏与上传文件保存在当前浏览器和站点地址的 IndexedDB 中。主题偏好保存在 localStorage。使用同一个浏览器配置与网址可以保留收藏，清除该站点的浏览器数据会清空收藏。开发和预览端口各自拥有独立的收藏。外部视频、来源网页与外链图片需要联网访问。

从页头「收藏」、直拍收藏、照片墙或页脚打开「收藏备份」。JSON 备份包含原始上传图片、喜欢与置顶、回归关联和首页「最近重温」。单个备份文件上限为 100 MB，支持导入 v1 和 v2。

- **合并**保留本地已有条目和已保存的「最近重温」，补入备份里的新条目。
- **换设备迁移**也会恢复未编辑预置条目里的个人设置。其他差异默认保留本地，可展开比较并选用备份版本。
- **替换**需确认，用备份恢复整个收藏和「最近重温」。恢复时会清除无法匹配到收藏条目的备份重温引用。

时间线中的每项发行都有专题页。编辑收藏时可指定所属回归，照片墙和直拍都可按回归筛选。照片大图支持方向键、左右滑动及上一张/下一张按钮。

## 项目结构

- `src/data.ts` 存放成员与发行资料、日期和链接。
- `src/Pages.tsx` 提供首页、成员页、发行列表与时间线。
- `src/collection.ts` 管理初始收藏、浏览器存储与链接校验。
- `src/CollectionPage.tsx` 提供收藏筛选、编辑器与照片大图。
- `src/styles.css` 集中定义主题、排版与响应式布局。
- `public/media/` 存放随项目提供的照片、封面与直拍缩略图。

成员资料以 [Hearts2Hearts 日本官网](https://hearts2heartsofficial.jp/profile/) 为依据。发行和大事记列有各自的来源。成员照片可按回归时期查找，照片日期留给有确切依据的条目。直拍日期按节目播出或演出日期记录。团体和成员素材的权益归原权利方所有。
